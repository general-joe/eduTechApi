import { Request, Response, NextFunction } from "express";
import {
  makeSubject,
  getSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
} from "../helpers/subjectHelper";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";
import { SubjectRequestDto } from "../validators/subjectSchema";

export const saveSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies SubjectRequestDto;
     
    const subject = await makeSubject(data);
    res.status(HttpStatus.CREATED).json({ subject });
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

export const getAllSubjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const subjects = await getSubjects();
    res.status(HttpStatus.OK).json({ subjects });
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

export const getSingleSubject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const subject = await getSubjectById(id);
    res.status(HttpStatus.OK).json({ subject });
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

export const updateSubjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const subject = await updateSubject(id, data);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Subject updated successfully", subject });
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

export const deleteSubjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const subject= await deleteSubject(id);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Subject deleted successfully", subject });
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
