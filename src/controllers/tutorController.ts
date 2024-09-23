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


export const signUpTutor =async (req:Request, res:Response,next:NextFunction) =>{
    const tutorData:Tutor=req.body satisfies TutorRequestDto
    const photo = req.file ? req.file.path : undefined;
    const picture = {
        photoUrl: "",
        photoKey: "",
    };
}