import { Request, Response, NextFunction } from "express";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";

import * as questionHelper from "../helpers/questionHelper";
import { Question, QuestionType } from "@prisma/client";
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

// export const addRightAnswers = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const { id } = req.params;
//   const { rightAnswerId } = req.body;
//   try {
//     const attachAnswer = await questionHelper.addRightAnswers(
//       rightAnswerId,
//       id
//     );
//     res
//       .status(HttpStatus.OK)
//       .json({ message: "successfully added answer", attachAnswer });
//   } catch (error) {
//     const err = error as ErrorResponse;
//     next(
//       new HttpException(
//         err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//         err.message
//       )
//     );
//   }
// };

// export const deleteRightAnswers = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const { id } = req.params;
//   const { rightAnswerId } = req.body;
//   try {
//     const deleteAnswer = await questionHelper.deleteRightAnswers(
//       rightAnswerId,
//       id
//     );
//     res
//       .status(HttpStatus.OK)
//       .json({ message: "Successfully deleted answer", deleteAnswer });
//   } catch (error) {
//     const err = error as ErrorResponse;
//     next(
//       new HttpException(
//         err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//         err.message
//       )
//     );
//   }
// };

// export const replaceRightAnswers = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   const { id } = req.params;
//   const { rightAnswerId } = req.body;
//   try {
//     const replaceAnswers = await questionHelper.replaceRightAnswers(
//       rightAnswerId,
//       id
//     );
//     res
//       .status(HttpStatus.OK)
//       .json({ message: "successfully replaced", replaceAnswers });
//   } catch (error) {
//     const err = error as ErrorResponse;
//     next(
//       new HttpException(
//         err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//         err.message
//       )
//     );
//   }
// };

// export const getRightAnswers = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const { id } = req.params;
//     const question = await questionHelper.getRightAnswers(id);
//     res
//       .status(HttpStatus.OK)
//       .json({ Question: question?.name, RightAnswers: question?.rightAnswer });
//   } catch (error) {
//     const err = error as ErrorResponse;
//     next(
//       new HttpException(
//         err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//         err.message
//       )
//     );
//   }
// };

export const getAllQuestionByQuestionSetId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { questionSetId } = req.params;
    const questionSet = await questionHelper.getAllQuestionByQuestionSetId(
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

export const saveQuestionAndOptions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = req.body;
    const saveQuestionsWithAnswers =
      await questionHelper.saveQuestionAndOptions(data);
    res
      .status(HttpStatus.CREATED)
      .json({ message: "saved successfully", saveQuestionsWithAnswers });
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

export const getQuestionsByTypeAndSubjectId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { questionType, subjectId } = req.query;

  // Validate query parameters
  if (!questionType || !subjectId) {
    return res
      .status(400)
      .json({ message: "Both questionType and subjectId are required" });
  }

  // Attempt to parse questionType to an enum
  const parsedQuestionType =
    QuestionType[questionType as keyof typeof QuestionType];
  if (!parsedQuestionType) {
    return res.status(400).json({ message: "Invalid questionType provided" });
  }

  try {
    // Call the helper function
    const questions = await questionHelper.getQuestionByTypeAndSubjectid(
      parsedQuestionType,
      subjectId as string
    );

    // Return questions if found
    res.status(200).json(questions);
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
