import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { compare, hash } from "../utils/bcrypt";
import { Tutor } from "@prisma/client";

import {
  tutorSchema,
  TutorRequestDto,
  UpdateTutorRequestDto,
  updateTutorSchema,
} from "../validators/tutorSchema";
import { ErrorResponse } from "../utils/types";
import cloudinary from "../utils/cloudinary";
import { signToken } from "../utils/jsonwebtoken";
import { generateOtp, sendOtpEmail } from "../utils/otpSender";
import * as crypto from "crypto";
export const createTutor = async (
  tutorData: Tutor,
  picture: { photoUrl: string; photoKey: string }
) => {
  try {
    const validateTutor = tutorSchema.safeParse(tutorData);
    if (!validateTutor.success) {
      const errors = validateTutor.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    const { email } = tutorData;
    const fintTutor = await prisma.tutor.findUnique({ where: { email } });
    if (fintTutor) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "Tutor already exists");
    }
    const hashedPassword = await hash(tutorData.password);
    if (!hashedPassword) {
      throw new HttpException(
        HttpStatus.INTERNAL_SERVER_ERROR,
        "Error hashing password"
      );
    }
    const newTutor: Tutor = await prisma.tutor.create({
      data: {
        ...tutorData,
        password: hashedPassword,
        photoUrl: picture.photoUrl,
        photoKey: picture.photoKey,
      },
    });
    const { password, ...restOfTutor } = newTutor;
    return restOfTutor as Tutor;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error registering tutors"
    );
  }
};

export const updateTutor = async (
  id: string,
  tutorData: Partial<Tutor>,
  picture?: { photoUrl: string; photoKey: string }
) => {
  try {
    const validateTutor = updateTutorSchema.safeParse(tutorData);
    if (!validateTutor.success) {
      const errors = validateTutor.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    const findTutor = await prisma.tutor.findUnique({ where: { id } });
    if (!findTutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }

    if (picture) {
      // Delete the existing photo from Cloudinary if it exists
      if (findTutor.photoKey) {
        await cloudinary.uploader.destroy(findTutor.photoKey);
      }

      // Update tutorData with new picture details
      tutorData.photoKey = picture.photoKey;
      tutorData.photoUrl = picture.photoUrl;
    }

    if (tutorData.password) {
      const hashedPassword = await hash(tutorData.password);
      if (!hashedPassword) {
        throw new HttpException(
          HttpStatus.INTERNAL_SERVER_ERROR,
          "Error hashing password"
        );
      }
      tutorData.password = hashedPassword;
    }
    const updatedTutor = await prisma.tutor.update({
      where: { id },
      data: tutorData,
    });
    const { password, ...restofUpdatedTutor } = updatedTutor;
    return restofUpdatedTutor as Tutor;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error updating Tutor data"
    );
  }
};

export const getTutorByEmail = async (email: string) => {
  try {
    const tutor = await prisma.tutor.findUnique({ where: { email } });
    if (!tutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }
    return tutor as Tutor;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving user information"
    );
  }
};

export const getAllTutors = async () => {
  try {
    const allTutors = await prisma.tutor.findMany();
    const tutorWithoutPasswords = allTutors.map(
      ({ password, ...restOfTutors }) => restOfTutors
    );
    return tutorWithoutPasswords as Tutor[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving all Tutors"
    );
  }
};

export const getTutorById = async (id: string) => {
  try {
    const tutor = await prisma.tutor.findUnique({ where: { id } });
    if (!tutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }

    return tutor as Tutor;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error fetching tutor by ID: "
    );
  }
};

export const deleteTutor = async (id: string) => {
  try {
    const tutor = await prisma.tutor.findUnique({ where: { id } });
    if (!tutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }
    await prisma.tutor.delete({ where: { id } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error deleting Tutor"
    );
  }
};

export const requestResetPassword = async (email: string) => {
  try {
    const findTutor = await prisma.tutor.findUnique({ where: { email } });
    if (!findTutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }
    const token = crypto.randomBytes(32).toString("hex");
    const tokenExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now
    await prisma.tutor.update({
      where: { email },
      data: { token, tokenExpires },
    });
    const resetLink = `http://localhost:4500/api/tutors/reset-password/${findTutor.id}/${token}`;
    await sendOtpEmail(email, resetLink);
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Unkown error"
    );
  }
};

export const resetPassword = async (
  id: string,
  newPassword: string,
  token: string
) => {
  try {
    const tutor = await prisma.tutor.findUnique({ where: { id } });
    if (!tutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }
    if (tutor.token !== token) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "Invalid Token");
    }
    if (tutor.otpExpires && new Date() > tutor.otpExpires) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "link has expired");
    }
    const hashedPassword = await hash(newPassword);
    if (!hashedPassword) {
      throw new HttpException(
        HttpStatus.INTERNAL_SERVER_ERROR,
        "Error hashing password"
      );
    }
    const updatedTutor = await prisma.tutor.update({
      where: { id },
      data: { password: hashedPassword, token: null, tokenExpires: null },
    });
    const { password, ...restOfUpdate } = updatedTutor;
    return restOfUpdate as Tutor;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error reseting password"
    );
  }
};

export const verifyTutorOtp = async (id: string, otp: string) => {
  try {
    const tutor = await prisma.tutor.findUnique({ where: { id } });

    if (!tutor) {
      throw new HttpException(HttpStatus.BAD_REQUEST, "Tutor not found");
    }

    // Check if the OTP matches
    if (tutor.otp !== otp) {
      throw new HttpException(HttpStatus.UNAUTHORIZED, "Invalid OTP");
    }

    // Generate a JWT token if OTP is correct
    const token = signToken({
      id: tutor.id,
      role: "tutor",
     
    });

    // Clear the OTP from the database after successful verification
    await prisma.tutor.update({
      where: {
        id: tutor.id,
      },
      data: { otp: null, otpExpires: null },
    });

    return token;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error reseting password"
    );
  }
};
