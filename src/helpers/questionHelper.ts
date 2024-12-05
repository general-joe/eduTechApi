import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import {
  questionSchema,
  UpdateQuestionSchema,
} from "../validators/questionSchema";
import { Question } from "@prisma/client";
import { ErrorResponse } from "../utils/types";
export const createQuestion = async (questionData: Question) => {
  try {
    const validatequestion = questionSchema.safeParse(questionData);
    if (!validatequestion.success) {
      const errors = validatequestion.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    const findQuestion = await prisma.question.findFirst({
      where: { name: questionData.name },
    });
    if (findQuestion) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "question already Exists"
      );
    }

    const newquestion = await prisma.question.create({
      data: { ...questionData },
    });
    return newquestion as Question;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding  question"
    );
  }
};

export const getAllQuestion = async () => {
  try {
    const Allquestion = await prisma.question.findMany({
      include: { subject: true },
    });
    return Allquestion as Question[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  questions"
    );
  }
};

export const getQuestionById = async (questionId: string) => {
  try {
    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
      include: { subject: true },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    const singlequestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    return singlequestion as Question;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  question"
    );
  }
};

export const updateQuestion = async (
  questionId: string,
  questionData: Partial<Question>
) => {
  try {
    const validatequestion = UpdateQuestionSchema.safeParse(questionData);
    if (!validatequestion.success) {
      const errors = validatequestion.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }

    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    const updatedquestion = await prisma.question.update({
      where: { id: questionId },
      data: { ...questionData },
    });
    return updatedquestion as Question;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error updating  question"
    );
  }
};

export const deleteQuestion = async (questionId: string) => {
  try {
    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    await prisma.question.delete({ where: { id: questionId } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error deleting  question"
    );
  }
};

export const addRightAnswers = async (
  answerIds: string[],
  questionId: string
) => {
  try {
    if (!Array.isArray(answerIds) || answerIds.length === 0) {
      throw new Error("answerIds must be a non-empty array.");
    }
    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    const updatedquestion = await prisma.question.update({
      where: { id: questionId },
      data: {
        rightAnswer: {
          connect: answerIds.map((id) => ({ id })),
        },
      },
      include: { rightAnswer: true },
    });
    return updatedquestion;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding Right  answers"
    );
  }
};

export const replaceRightAnswers = async (
  answerIds: string[],
  questionId: string
) => {
  try {
    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    const updatedQuestion = await prisma.question.update({
      where: { id: questionId },
      data: {
        rightAnswer: {
          set: answerIds.map((id) => ({ id })),
        },
      },
      include: { rightAnswer: true },
    });
    return updatedQuestion;
  } catch (error) {}
};

export const deleteRightAnswers = async (
  answerIds: string[],
  questionId: string
) => {
  try {
    const findquestion = await prisma.question.findUnique({
      where: { id: questionId },
    });
    if (!findquestion) {
      throw new Error(`question with ID ${questionId} does not exist.`);
    }
    const updatedquestion = await prisma.question.update({
      where: { id: questionId },
      data: {
        rightAnswer: {
          disconnect: answerIds.map((id) => ({ id })),
        },
      },
      include: { rightAnswer: true },
    });
    return updatedquestion;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding Right  answers"
    );
  }
};

export const getRightAnswers = async (id: string) => {
  try {
    const question = await prisma.question.findUnique({
      where: { id },
      include: { rightAnswer: true },
    });
    return question;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding Right  answers"
    );
  }
};

export const getAllQuestionByQuestionSetId = async (questionSetId: string) => {
  try {
    const allQuestions = await prisma.question.findMany({
      where: { questionSetId },
    });
    return allQuestions as Question[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding Right  answers"
    );
  }
};
