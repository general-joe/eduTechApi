import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import {
  questionSchema,
  UpdateQuestionSchema,
} from "../validators/questionSchema";
import { Question,answers ,QuestionType} from "@prisma/client";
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

// export const addRightAnswers = async (
//   answerIds: string[],
//   questionId: string
// ) => {
//   try {
//     if (!Array.isArray(answerIds) || answerIds.length === 0) {
//       throw new Error("answerIds must be a non-empty array.");
//     }
//     const findquestion = await prisma.question.findUnique({
//       where: { id: questionId },
//     });
//     if (!findquestion) {
//       throw new Error(`question with ID ${questionId} does not exist.`);
//     }
//     const updatedquestion = await prisma.question.update({
//       where: { id: questionId },
//       data: {
//         rightAnswer: {
//           connect: answerIds.map((id) => ({ id })),
//         },
//       },
//       include: { rightAnswer: true },
//     });
//     return updatedquestion;
//   } catch (error) {
//     const err = error as ErrorResponse;
//     throw new HttpException(
//       err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//       err.message || "Error adding Right  answers"
//     );
//   }
// };

// export const replaceRightAnswers = async (
//   answerIds: string[],
//   questionId: string
// ) => {
//   try {
//     const findquestion = await prisma.question.findUnique({
//       where: { id: questionId },
//     });
//     if (!findquestion) {
//       throw new Error(`question with ID ${questionId} does not exist.`);
//     }
//     const updatedQuestion = await prisma.question.update({
//       where: { id: questionId },
//       data: {
//         rightAnswer: {
//           set: answerIds.map((id) => ({ id })),
//         },
//       },
//       include: { rightAnswer: true },
//     });
//     return updatedQuestion;
//   } catch (error) {}
// };

// export const deleteRightAnswers = async (
//   answerIds: string[],
//   questionId: string
// ) => {
//   try {
//     const findquestion = await prisma.question.findUnique({
//       where: { id: questionId },
//     });
//     if (!findquestion) {
//       throw new Error(`question with ID ${questionId} does not exist.`);
//     }
//     const updatedquestion = await prisma.question.update({
//       where: { id: questionId },
//       data: {
//         rightAnswer: {
//           disconnect: answerIds.map((id) => ({ id })),
//         },
//       },
//       include: { rightAnswer: true },
//     });
//     return updatedquestion;
//   } catch (error) {
//     const err = error as ErrorResponse;
//     throw new HttpException(
//       err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//       err.message || "Error adding Right  answers"
//     );
//   }
// };

// export const getRightAnswers = async (id: string) => {
//   try {
//     const question = await prisma.question.findUnique({
//       where: { id },
//       include: { rightAnswer: true },
//     });
//     return question;
//   } catch (error) {
//     const err = error as ErrorResponse;
//     throw new HttpException(
//       err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//       err.message || "Error adding Right  answers"
//     );
//   }
// };

export const getAllQuestionByQuestionSetId = async (questionSetId: string) => {
  try {
    // First, find all the relationships between questions and the question set
    const questionSetQuestions = await prisma.questionSetQuestion.findMany({
      where: {
        questionSetId: questionSetId,  // filter by the provided question set ID
      },
      select: {
        questionId: true,  // only get the questionId
      },
    });

    // Extract the question IDs from the results
    const questionIds = questionSetQuestions.map((qsq) => qsq.questionId);

    // Now fetch the actual questions based on the questionIds
    const allQuestions = await prisma.question.findMany({
      where: {
        id: {
          in: questionIds,  // match any question ID in the extracted list
        },
      },
    });

    return allQuestions;  // return the questions
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error fetching questions by question set ID"
    );
  }
};






export const saveQuestionAndOptions = async(data:{question:Question,options: answers[]})=>{
  //TODO: check validation
  try {

    const validatequestion = questionSchema.safeParse(data.question);
    if (!validatequestion.success) {
      const errors = validatequestion.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
      const saveQuestions = await prisma.question.create({
          data:{
           ...data.question
          }
      })
      if(saveQuestions)
            await  Promise.all(data.options.map(  async option=> 
                  await prisma.answers.create({data:{...option,questionId:saveQuestions.id}} )))
  } catch (error) {
      const err = error as ErrorResponse
      console.log(err)
      throw new HttpException(
          err.status || HttpStatus.INTERNAL_SERVER_ERROR,
          err.message || "Error saving question and options"
      );
  }

}


export const getQuestionByTypeAndSubjectid = async (questionType: QuestionType, subjectId: string) => {
  if (!questionType || !subjectId) {
    throw new HttpException(HttpStatus.NOT_FOUND, 'Question not found');
  }

  try {
    const questions = await prisma.question.findMany({
      where: {
        type: questionType,
        subjectId,
      },
      include: {
        answers: true, // Include related answers
      },
    });

    if (questions.length === 0) {
      throw new HttpException(HttpStatus.NOT_FOUND, 'No questions found');
    }

    return questions;
  } catch (error: unknown) {
    throw new HttpException(HttpStatus.INTERNAL_SERVER_ERROR, (error as Error).message || 'Error querying questions');
  }
};



