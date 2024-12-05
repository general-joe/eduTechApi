import { Request, Response, NextFunction } from "express";
import {
  makeGrade,
  getGrades,
  getGradeById,
  updateGrade,
  deleteGrade,
  assignGradetoStudentSubject
} from "../helpers/gradeHelper";
import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";
import { GradeRequestDto } from "../validators/gradeSchema";

export const saveGrade = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body satisfies GradeRequestDto;

    const grade = await makeGrade(data);
    res.status(HttpStatus.CREATED).json({ grade });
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

export const getAllGrades = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const grades = await getGrades();
    res.status(HttpStatus.OK).json({ grades });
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

export const getSingleGrade = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const grade = await getGradeById(id);
    res.status(HttpStatus.OK).json({ grade });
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

export const updateGradeById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const grade = await updateGrade(id, data);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Grade updated successfully", grade });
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

export const deleteGradeById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await deleteGrade(id);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "Grade deleted successfully" });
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

export const createStudentSubjectGrade = async(
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { studentId, questionSetId, subjectId } = req.params;

  try {
    const assignedGrade = await assignGradetoStudentSubject(
      studentId,
      questionSetId,
      subjectId
    );
    res
      .status(200)
      .json({ message: "Grade assigned", data: assignedGrade });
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