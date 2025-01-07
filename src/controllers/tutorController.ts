import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import cloudinary from "../utils/cloudinary";
import * as tutorHelper from "../helpers/tutorHelper";
import { Tutor } from "@prisma/client";
import {
  UpdateTutorRequestDto,
  TutorRequestDto,
} from "../validators/tutorSchema";
import { generateOtp, sendOtpEmail } from "../utils/otpSender";
import { compare } from "../utils/bcrypt";
import { setInvalidToken, UserPayload } from "../utils/jsonwebtoken";
import { jwtDecode } from "jwt-decode";

export const signUpTutor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const tutorData: Tutor = req.body satisfies TutorRequestDto;
  const photo = req.file ? req.file.path : undefined;
  const picture = {
    photoUrl: "",
    photoKey: "",
  };

  try {
    if (photo) {
      const uploaded = await cloudinary.uploader.upload(photo, {
        folder: "tutor/",
      });
      if (uploaded) {
        picture.photoUrl = uploaded.secure_url;
        picture.photoKey = uploaded.public_id;
      }
    }

    const tutor = await tutorHelper.createTutor(tutorData, picture);
    res
      .status(HttpStatus.OK)
      .json({ message: "tutor created successfully", user: tutor });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getAllTutors = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allTutors = await tutorHelper.getAllTutors();
    res.status(HttpStatus.OK).json(allTutors);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getTutorByEmail = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;
    const tutor = await tutorHelper.getTutorByEmail(email);
    res.status(HttpStatus.OK).json(tutor);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getTutorById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const tutor = await tutorHelper.getTutorById(id);
    res.status(HttpStatus.OK).json(tutor);
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const updateTutor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const photo = req.file ? req.file.path : undefined;
  const picture = {
    photoUrl: "",
    photoKey: "",
  };
  const { id } = req.params;
  const tutorData: Tutor = req.body satisfies UpdateTutorRequestDto;
  try {
    if (photo) {
      const uploaded = await cloudinary.uploader.upload(photo, {
        folder: "tutor/",
      });
      if (uploaded) {
        picture.photoUrl = uploaded.secure_url;
        picture.photoKey = uploaded.public_id;
      }
    }
    const tutor = await tutorHelper.updateTutor(id, tutorData, picture);
    res
      .status(HttpStatus.OK)
      .json({ messge: "tutor updated successfully", user: tutor });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const deleteTutor = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  try {
    await tutorHelper.deleteTutor(id);
    res.status(HttpStatus.OK).json({ "tutor deleted successfully": id });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const requestResetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email } = req.body;

  const request = await tutorHelper.requestResetPassword(email);
  res.status(HttpStatus.OK).json({ message: "Check your email" });
};

export const resetPassword = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { password } = req.body;
  const { id, token } = req.params;
  try {
    const updateTutor = await tutorHelper.resetPassword(id, password, token);

    res.status(HttpStatus.OK).json({ message: "Password reset successfully" });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const tutorLogIn = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;
    const authHeader = req.header("Authorization");
    const token = authHeader?.split(" ")[1];

    if (token) {
      try {
        const decoded = jwtDecode<UserPayload & { exp: number }>(token);

        const currentTime = Date.now() / 1000;
        if (decoded.exp && decoded.exp > currentTime) {
          const tutor = await tutorHelper.getTutorById(decoded.id);
          if (tutor) {
            return res.status(HttpStatus.OK).json({
              message: "success logging in",
              tutorId: tutor.id,
              token,
            });
          }
        }
      } catch (err) {
        console.error("Invalid or expired token: ", err);
      }
    }

    const tutor = await tutorHelper.getTutorByEmail(email);
    if (!tutor) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
    }

    const isMatch = await compare(password, tutor.password);
    if (!isMatch) {
      throw new HttpException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
    }

    const otp = generateOtp();
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000);
    await tutorHelper.updateTutor(tutor.id, { otp, otpExpires });
    await sendOtpEmail(email, otp);

    res.status(HttpStatus.OK).json({
      tutorId: tutor.id,
      message:
        "OTP sent to your email, valid for 15 minutes. Please verify to complete login.",
    });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const verifyTutorOtp = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { otp } = req.body;
    const verifyToken = await tutorHelper.verifyTutorOtp(id, otp);
    res
      .status(HttpStatus.OK)
      .json({ message: "OTP verified successfully", verifyToken });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const getTutorProfile = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Check for Authorization header
    const authHeader = req.header("Authorization");
    if (!authHeader) {
      return res
        .status(HttpStatus.FORBIDDEN)
        .json({ message: "No token provided" });
    }

    // Extract token
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res
        .status(HttpStatus.FORBIDDEN)
        .json({ message: "Invalid token format" });
    }

    // Decode and validate token
    let decoded: UserPayload & { exp: number }; // Updated type to include exp
    try {
      decoded = jwtDecode<UserPayload & { exp: number }>(token); // Include exp in the decoded type
    } catch (error) {
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ message: "Invalid token" });
    }

    // Check token expiration
    const currentTime = Date.now() / 1000;
    if (decoded.exp < currentTime) {
      // Changed to check if token is expired
      return res
        .status(HttpStatus.UNAUTHORIZED)
        .json({ message: "Token expired" });
    }

    // Retrieve tutor from DB
    const tutor = await tutorHelper.getTutorById(decoded.id);
    if (!tutor) {
      return res
        .status(HttpStatus.NOT_FOUND)
        .json({ message: "Tutor not found" });
    }

    // Respond with tutor profile
    res.status(HttpStatus.OK).json({ tutor });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    setInvalidToken();
    res.status(HttpStatus.OK).json({ message: "Logout successful" });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};
