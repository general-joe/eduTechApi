import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { QuestionSet } from "@prisma/client";
import { ErrorResponse } from "../utils/types";
import {
  QuestionSetSchema,
  updateQuestionSetSchema,
} from "../validators/questionSetSchema"; // Assuming you have schema validation for question set

// Create a new QuestionSet
export const createQuestionSet = async (questionSetData: {
  name: string;
  description?: string;
  classId: string;
  status: "ACTIVE" | "PENDING" | "SUBMITTED";
  activeTime: Date;
  duration:Date;
  tutorId:string;
  subjectId:string;
}) => {
  try {
    // Validate the input data
    const validateQuestionSet = QuestionSetSchema.safeParse(questionSetData);
    if (!validateQuestionSet.success) {
      const errors = validateQuestionSet.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }

    // Check if the QuestionSet already exists
    const findQuestionSet = await prisma.questionSet.findFirst({
      where: { name: questionSetData.name },
    });
    if (findQuestionSet) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "QuestionSet already exists."
      );
    }

    // Create the QuestionSet
    const newQuestionSet = await prisma.questionSet.create({
      data: { ...questionSetData },
    });
    return newQuestionSet as QuestionSet;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding QuestionSet"
    );
  }
};

// Get all QuestionSets for a given class
export const getAllQuestionSets = async (classId: string) => {
  try {
    const questionSets = await prisma.questionSet.findMany({
      where: { classId },
      include: {
        questions: true, // Include related questions for each QuestionSet
      },
    });
    return questionSets as QuestionSet[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving QuestionSets"
    );
  }
};

// Get a single QuestionSet by its ID
export const getQuestionSetById = async (questionSetId: string) => {
  try {
    const questionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
      include: {
        questions: true, // Include related questions
        class: true, // Include related class info
        StudentAnswer: true, // Include student answers
      },
    });
    if (!questionSet) {
      throw new Error(`QuestionSet with ID ${questionSetId} does not exist.`);
    }
    return questionSet as QuestionSet;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving QuestionSet"
    );
  }
};

// Update a QuestionSet
export const updateQuestionSet = async (
  questionSetId: string,
  questionSetData: Partial<QuestionSet>
) => {
  try {
    // Validate input data
    const validateQuestionSet =
      updateQuestionSetSchema.safeParse(questionSetData);
    if (!validateQuestionSet.success) {
      const errors = validateQuestionSet.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }

    // Find the existing QuestionSet
    const findQuestionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
    });
    if (!findQuestionSet) {
      throw new Error(`QuestionSet with ID ${questionSetId} does not exist.`);
    }

    // Update the QuestionSet
    const updatedQuestionSet = await prisma.questionSet.update({
      where: { id: questionSetId },
      data: { ...questionSetData },
    });
    return updatedQuestionSet as QuestionSet;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error updating QuestionSet"
    );
  }
};

// Delete a QuestionSet
export const deleteQuestionSet = async (questionSetId: string) => {
  try {
    const findQuestionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
    });
    if (!findQuestionSet) {
      throw new Error(`QuestionSet with ID ${questionSetId} does not exist.`);
    }

    // Delete the QuestionSet
    await prisma.questionSet.delete({
      where: { id: questionSetId },
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error deleting QuestionSet"
    );
  }
};

// Add questions to a QuestionSet
export const addQuestionsToQuestionSet = async (
  questionSetId: string,
  questionIds: string[]
) => {
  try {
    const findQuestionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
    });
    if (!findQuestionSet) {
      throw new Error(`QuestionSet with ID ${questionSetId} does not exist.`);
    }

    const updatedQuestionSet = await prisma.questionSet.update({
      where: { id: questionSetId },
      data: {
        questions: {
          connect: questionIds.map((id) => ({ id })),
        },
      },
    });
    return updatedQuestionSet;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding questions to QuestionSet"
    );
  }
};

// Remove questions from a QuestionSet
export const removeQuestionsFromQuestionSet = async (
  questionSetId: string,
  questionIds: string[]
) => {
  try {
    const findQuestionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
    });
    if (!findQuestionSet) {
      throw new Error(`QuestionSet with ID ${questionSetId} does not exist.`);
    }

    const updatedQuestionSet = await prisma.questionSet.update({
      where: { id: questionSetId },
      data: {
        questions: {
          disconnect: questionIds.map((id) => ({ id })),
        },
      },
    });
    return updatedQuestionSet;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error removing questions from QuestionSet"
    );
  }
};
