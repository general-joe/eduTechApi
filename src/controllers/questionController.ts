import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";

import * as questionHelper from "../helpers/questionHelper";
import { Question } from "@prisma/client";
import {
  UpdateQuestionRequestDto,
  QuestionRequestDto,
} from "../validators/questionSchema";

export const createQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionData: Question = req.body satisfies QuestionRequestDto;
    const newQuestion = await questionHelper.createQuestion(questionData);
    res.status(HttpStatus.CREATED).json(newQuestion);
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

export const getAllQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allQuestion = await questionHelper.getAllQuestion();
    res.status(HttpStatus.OK).json(allQuestion);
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

export const getQuestionById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionId = req.params.id;
    const questionById = await questionHelper.getQuestionById(questionId);
    res.status(HttpStatus.OK).json(questionById);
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

export const updateQuestion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionData: Question = req.body satisfies UpdateQuestionRequestDto;
    const questionId = req.params.id;
    const updatequestion = await questionHelper.updateQuestion(
      questionId,
      questionData
    );
    res.status(HttpStatus.OK).json(updatequestion);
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

export const deletequestion = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionId = req.params.id;
    await questionHelper.deleteQuestion(questionId);
    res.status(HttpStatus.OK).json({ message: "successfully deleted" });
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
