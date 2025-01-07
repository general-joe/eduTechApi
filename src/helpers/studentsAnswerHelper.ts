//TODO: add questionId as an object of strings
import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
export const saveStudentAnswer = async (
  answer: { questionSetId:string, questionId: string; answerId: string, studentId:string }
) => {
  try {
    const student = await prisma.student.findUnique({
      where:{id:answer.studentId}
    })
    const existAnswer = await prisma.answers.findUnique({
      where:{id:answer.answerId}
    })
    if(!student || !existAnswer){
      return {existAnswer, student}
    }
     
    // Check if the selected answer is the correct one
        const existingAnswer = await prisma.studentAnswer.findFirst({
          where: { studentId:answer.studentId, questionId: answer.questionId }
        })
        
        if (!existingAnswer) {
          // conncet student to question on the studentAnswer table
          const saveAnswer = await prisma.studentAnswer.create({
            data:{
              ...answer
            }
          })
          return saveAnswer
        }
        //
        if(existingAnswer.answerId !== answer.answerId){
           await prisma.studentAnswer.delete({
            where:{
              id:existingAnswer.id
            }
          })
         const saveAnswer =  await prisma.studentAnswer.create({data:{...answer}})
          return saveAnswer
        }else{
          return existingAnswer
        }
        
      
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
    const totalQuestions = await prisma.question.count();

    const correctAnswers = await prisma.studentAnswer.count({
      where: {
        studentId,
        questionSetId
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
      questionSetId
    },
    include: {
      question: true,
    },
  });
};



export const getStudentsWhoAttemptedQuestionSet = async (
  questionSetId: string
) => {
  try {
    // Find students who have answered questions in the specified question set
    return await prisma.student.findMany({
      where: {
        StudentAnswer: {
          some: {
            questionSetId, // Filter by questionSetId
          },
        },
      },
      include: {
        StudentAnswer: true, // Optionally, include the student's answers
      },
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving data"
    );
  }
};



//  TODO: backend guys should implement this method
export const computeResults = async (questionSetId: string) => {
  const results = await prisma.studentAnswer.findMany({
    where: {
      questionSetId,
    },
    include: {
      answer:true
    },
  });

  // Map and format results
  const resultWithScore:{studentId:string,score:number,questionSetId:string}[] = []
  
  //counting scores or correct answers
  results.map(result => {
    const student =resultWithScore.find(s=>s.studentId===result.studentId)
    if(student){
      const score= result.answer.isCorrect? 1:0
      student.score+=score
    }else{
      const score= result.answer.isCorrect? 1:0
      resultWithScore.push({studentId:result.studentId,score:+score,questionSetId})
    }
  });

  // Save to Results Table (Optional)
  const saveResults = await prisma.score.createMany({
    data: resultWithScore,
    skipDuplicates: true,
  })
  return saveResults
};


export const getResultsByQuestionSetId = async (questionSetId:string) => {
  try {
      const results = await prisma.score.findMany({
          where:{questionSetId},
          include:{
              student:true,
              questionSet:true,
          }
      })
      //count the totals number of question that belong to this questionSet
      const questionSet = await prisma.questionSet.findUnique({
          where:{id:questionSetId},
          include:{
              questions:true
          }
      })
      const totalQuestions = questionSet?.questions.length
      const data = {results,totalQuestions}
      return data
  } catch (error) {
      throw new Error("Failed to get results")
  }
}

//TODO: backend team should implement this method
// this function delete student results
export const deleteResults = async (resultsId:string) => {
  try {
      const results = await prisma.score.delete({
          where:{id:resultsId}
      })
      return results
  } catch (error) {
      throw new Error("Failed to delete results")
  }
}

//function to for student to view their results
export const getResultsByStudentId = async (studentId:string) => {
  try {
      const results = await prisma.score.findMany({
          where:{studentId},
          select:{
              score:true,
              questionSet:{
                  select:{
                      id:true,
                      name:true,
                      subject:{
                          select:{
                              name:true
                          }
                      }
                  }
              }
          }
      })
      const questionSet = await prisma.questionSet.findUnique({
          where:{id:results[0].questionSet.id},
          include:{
              questions:true
          }
      })
      const totalQuestions = questionSet?.questions.length
      const data = {results,totalQuestions}
      return data
  } catch (error) {
      throw new Error("Failed to get results")
  }
}

