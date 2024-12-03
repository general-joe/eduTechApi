import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
export const saveStudentAnswer = async (
  studentId: string,
  questionSetId: string,
  answers: { questionId: string; selectedAnswerId: string }[]
) => {
  try {
    // Check if the selected answer is the correct one
    const answerData = await Promise.all(
      answers.map(async (answer) => {
        const existingAnswer = await prisma.studentAnswer.findFirst({
          where: { studentId, questionSetId, questionId: answer.questionId },
        });
        const isCorrect =
          (await prisma.answers.findFirst({
            where: {
              id: answer.selectedAnswerId,
              questionId: answer.questionId,
              question: {
                rightAnswer: {
                  some: { id: answer.selectedAnswerId },
                },
              },
            },
          })) !== null;

        if (existingAnswer) {
          return prisma.studentAnswer.update({
            where: { id: existingAnswer.id },
            data: {
              selectedAnswerId: answer.selectedAnswerId,
              isCorrect,
            },
          });
        }

        return {
          studentId,
          questionSetId,
          questionId: answer.questionId,
          selectedAnswerId: answer.selectedAnswerId,
          isCorrect,
        };
      })
    );

    // Save all answers in a single database transaction
    return prisma.studentAnswer.createMany({
      data: answerData,
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error saving student  answers"
    );
  }
};

export const getStudentScoreForQuestionSet = async (
  studentId: string,
  questionSetId: string
) => {
  try {
    const totalQuestions = await prisma.question.count({
      where: {
        questionSetId,
      },
    });

    const correctAnswers = await prisma.studentAnswer.count({
      where: {
        studentId,
        questionSetId,
        isCorrect: true,
      },
    });

    return {
      totalQuestions,
      correctAnswers,
      score: (correctAnswers / totalQuestions) * 100,
    };
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "unknown error"
    );
  }
};

export const getStudentAnswersForQuestionSet = async (
  studentId: string,
  questionSetId: string
) => {
  return prisma.studentAnswer.findMany({
    where: {
      studentId,
      questionSetId,
    },
    include: {
      question: true,
      selectedAnswer: true,
    },
  });
};

export const getStudentsWhoAttemptedQuestionSet = async (
  questionSetId: string
) => {
  try {
    return prisma.student.findMany({
      where: {
        StudentAnswer: {
          some: { questionSetId },
        },
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        indexNumber: true,
        // Add other student fields you want to retrieve
      },
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving answering"
    );
  }
};
