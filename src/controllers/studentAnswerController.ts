import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import * as studentAnswerHelper from "../helpers/studentsAnswerHelper";

export const saveStudentAnswer = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const answer = req.body;
  try {
    const result = await studentAnswerHelper.saveStudentAnswer(answer);
    res
      .status(HttpStatus.OK)
      .json({ message: "Answers saved successfully", data: result });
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

export const getStudentScoreForQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { studentId, questionSetId } = req.params;

  try {
    const scoreData = await studentAnswerHelper.getStudentScoreForQuestionSet(
      studentId,
      questionSetId
    );
    res
      .status(200)
      .json({ message: "Score retrieved successfully", data: scoreData });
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

export const getStudentAnswersForQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { studentId, questionSetId } = req.params;

  try {
    const answers = await studentAnswerHelper.getStudentAnswersForQuestionSet(
      studentId,
      questionSetId
    );
    res
      .status(200)
      .json({ message: "Answers retrieved successfully", data: answers });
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

export const getStudentsWhoAttemptedQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { questionSetId } = req.params;
  try {
    const students =
      await studentAnswerHelper.getStudentsWhoAttemptedQuestionSet(
        questionSetId
      );
    res
      .status(200)
      .json({ message: "Students retrieved successfully", data: students });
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

export const computeResultsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { questionSetId } = req.params;
  try {
    const computedResults = await studentAnswerHelper.computeResults(
      questionSetId
    );
    res.status(HttpStatus.CREATED).json({ computedResults });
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

export const getResults = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { questionSetId } = req.params;
  try {
    const results = await studentAnswerHelper.getResultsByQuestionSetId(
      questionSetId
    );
    res.status(HttpStatus.CREATED).json({ results });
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

//TODO: backend team should implement this method
export const DeleteResults = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { resultsId } = req.params;
  try {
    const results = await studentAnswerHelper.deleteResults(resultsId);
    res.status(HttpStatus.CREATED).json({ results });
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

// function to for student to view their results
export const getResultsByStudentIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { studentId } = req.params;
  try {
    const results = await studentAnswerHelper.getResultsByStudentId(studentId);
    res.status(HttpStatus.CREATED).json({ results });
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
