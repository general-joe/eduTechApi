import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";

import * as classesHelper from "../helpers/classesHelper";
import { Classes } from "@prisma/client";
import { ClassesRequestDto, UpdateClassesRequestDto } from "../validators/classesSchema";
import { UpdateQuestionRequestDto } from "../validators/questionSchema";

export const addClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const classData: Classes = req.body satisfies ClassesRequestDto;
    const newClass =await classesHelper.addClass(classData);
    res.status(HttpStatus.CREATED).json(newClass);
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

export const getAllClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allclass = await classesHelper.getAllClass();
    res.status(HttpStatus.OK).json(allclass);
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

export const getClassbyId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const classId = req.params.id;
    const classById = await classesHelper.getClassbyId(classId);
    res.status(HttpStatus.OK).json(classById);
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

export const updateClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const classData: Classes = req.body satisfies UpdateClassesRequestDto
    const classId = req.params.id;
    const updateClass = await classesHelper.updateClass(classId, classData);
    res.status(HttpStatus.OK).json(updateClass);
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

export const deleteClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const classId = req.params.id;
    await classesHelper.deleteClass(classId);
    res.status(HttpStatus.OK).json({message:"successfully deleted"})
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
