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

    const tutor = await tutorHelper.createTutor(tutorData);
    res.status(HttpStatus.OK).json({ "tutor created successfully": tutor });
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
    const tutor = await tutorHelper.updateTutor(id, tutorData);
    res.status(HttpStatus.OK).json({ "tutor updated successfully": tutor });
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

export const resetPassword = async(req: Request,
    res: Response,
    next: NextFunction)=>{
        const {email,password} = req.body;
        try{
            const tutor = await tutorHelper.getTutorByEmail(email);
            if(!tutor){
                throw new HttpException(HttpStatus.NOT_FOUND, "Tutor not found");
            }
        // Update tutor password
            await tutorHelper.resetPassword(email, password);

            

            res.status(HttpStatus.OK).json({message: "Password reset successfully"});
        }catch(error){
            const err = error as ErrorResponse;
            next(
                new HttpException(
                    err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                    err.message
                )
            );
        }
    }
