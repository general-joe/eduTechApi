


// const calculateStudentScore = async (studentId: string) => {
//   const studentAnswers = await prisma.studentAnswer.findMany({
//     where: {
//       studentId: studentId
//     },
//     include: {
//       answers: true
//     }
//   });

//   let totalCorrect = 0;
//   let totalAttempts = 0;

//   for (const answer of studentAnswers) {
//     const correctAnswers = answer.answers.filter(a => a.rightAnswerFor !== null);
    
//     totalCorrect += correctAnswers.length;
//     totalAttempts += answer.answers.length;
//   }

//   const scorePercentage = totalCorrect / totalAttempts * 100;

//   return {
//     studentId,
//     totalCorrect,
//     totalAttempts,
//     scorePercentage
//   };
// };




/*
export const getQuestionSetForStudent = async (
  studentId: string,
  questionSetId: string
) => {
  try {
    // Fetch the question set with the activation time
    const questionSet = await prisma.questionSet.findUnique({
      where: { id: questionSetId },
    });

    // Get the current time
    const currentTime = new Date();

    // Check if the current time is before the activation time
    if (currentTime < questionSet.activationTime) {
      throw new HttpException(
        HttpStatus.FORBIDDEN,
        "The question set has not yet been activated."
      );
    }

    // If activation time has passed, return the questions
    return prisma.question.findMany({
      where: {
        questionSetId: questionSetId,
      },
      include: {
        answers: true, // Include answers if needed
      },
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving question set"
    );
  }
};





    */



import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { ErrorResponse } from "../utils/types";

export type questions = {
    questionSetId: string;
    description: string ;
    subjectId: string;
    classId: string;
  }

  export type Options = {
    id?: string;
    name:string;
    typeId:string;
    questionId: string;
    description: string;
    isCorect: boolean;
  };

// export const saveQuestionAndOptions = async(data:{question:questions,options: Options[]})=>{
//     //TODO: check validation
//     try {
//         const saveQuestions = await prisma.question.create({
//             data:{
//                 name:data.question.description,
//                 questionSetId:data.question.questionSetId,
//             }
//         })
//         if(saveQuestions)
//               await  Promise.all(data.options.map(  async option=> 
//                     await prisma.answers.create({data:{...option,questionId:saveQuestions.id}} )))
//     } catch (error) {
//         const err = error as ErrorResponse
//         console.log(err)
//         throw new HttpException(
//             err.status || HttpStatus.INTERNAL_SERVER_ERROR,
//             err.message || "Error saving question and options"
//         );
//     }

// }