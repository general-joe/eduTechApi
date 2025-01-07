import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";

import * as questionSetHelper from "../helpers/questionSetHelper"; // Importing question set helper functions

import {
  UpdateQuestionSetRequestDto,
  QuestionSetRequestDto,
} from "../validators/questionSetSchema"; // Assuming you have schema validation for QuestionSet

export const createQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Validate and extract the data from the request body
    const questionSetData: QuestionSetRequestDto = req.body;

    // Call helper function to create the QuestionSet
    const newQuestionSet = await questionSetHelper.createQuestionSet(
      questionSetData
    );

    // Respond with the created QuestionSet
    res.status(HttpStatus.CREATED).json(newQuestionSet);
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

export const getAllQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const allQuestionSets = await questionSetHelper.getAllQuestionSet();
    res.status(HttpStatus.OK).json(allQuestionSets);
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

export const getAllQuestionSetsForClass = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const classId = req.params.classId;
    const allQuestionSets = await questionSetHelper.getAllQuestionSetsForClass(
      classId
    );
    res.status(HttpStatus.OK).json(allQuestionSets);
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

export const getQuestionSetById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionSetId = req.params.id;
    const questionSet = await questionSetHelper.getQuestionSetById(
      questionSetId
    );
    res.status(HttpStatus.OK).json(questionSet);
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

export const updateQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionSetId = req.params.id;
    const questionSetData: UpdateQuestionSetRequestDto = req.body;

    // Call helper function to update the QuestionSet
    const updatedQuestionSet = await questionSetHelper.updateQuestionSet(
      questionSetId,
      questionSetData
    );

    // Respond with the updated QuestionSet
    res.status(HttpStatus.OK).json(updatedQuestionSet);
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

export const deleteQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionSetId = req.params.id;

    // Call helper function to delete the QuestionSet
    await questionSetHelper.deleteQuestionSet(questionSetId);

    // Respond with a success message
    res
      .status(HttpStatus.OK)
      .json({ message: "Successfully deleted the QuestionSet" });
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

export const addQuestionsToQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  const { questionIds } = req.body; // Array of question IDs to add to the QuestionSet
  try {
    // Call helper function to add questions to the QuestionSet
    const updatedQuestionSet =
      await questionSetHelper.addQuestionsToQuestionSet(id, questionIds);

    // Respond with success
    res
      .status(HttpStatus.OK)
      .json({ message: "Successfully added questions", updatedQuestionSet });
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

export const removeQuestionsFromQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  const { questionIds } = req.body; // Array of question IDs to remove from the QuestionSet
  try {
    // Call helper function to remove questions from the QuestionSet
    const updatedQuestionSet =
      await questionSetHelper.removeQuestionsFromQuestionSet(id, questionIds);

    // Respond with success
    res
      .status(HttpStatus.OK)
      .json({ message: "Successfully removed questions", updatedQuestionSet });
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

export const activateQuestionSet = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { id } = req.params;
  const { activeTime, duration } = req.body as {
    activeTime: Date;
    duration: Date;
  };
  console.log(activeTime, duration);
  if (!activeTime || !duration) {
    throw new HttpException(
      HttpStatus.BAD_REQUEST,
      "Active time is required and duration is required"
    );
  }
  try {
    const ActivateQuestionSet = await questionSetHelper.activateQuestionSet(
      id,
      { activeTime, duration }
    );
    res.status(HttpStatus.OK).json(ActivateQuestionSet);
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

export const questionSetStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const questionSetStatus = await questionSetHelper.questionSetStatus();
    res.status(HttpStatus.OK).json(questionSetStatus);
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
