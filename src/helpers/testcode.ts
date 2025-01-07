import prisma from "../utils/prisma";
import HttpException from '../utils/http-error';
import { HttpStatus } from '../utils/http-status';
// // studentController.ts

// import { calculateStudentScore, getStudentQuestionHistory, getStudentProgress } from '../helpers/studentHelpers';

// export const getStudentScore = async (req: Request, res: Response) => {
//   try {
//     const { studentId } = req.params;
//     const score = await calculateStudentScore(studentId);
//     res.status(200).json(score);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to calculate score' });
//   }
// };

// export const getStudentQuestionHistory = async (req: Request, res: Response) => {
//   try {
//     const { studentId } = req.params;
//     const history = await getStudentQuestionHistory(studentId);
//     res.status(200).json(history);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to retrieve question history' });
//   }
// };

// export const getStudentProgress = async (req: Request, res: Response) => {
//   try {
//     const { studentId } = req.params;
//     const progress = await getStudentProgress(studentId);
//     res.status(200).json(progress);
//   } catch (error) {
//     res.status(500).json({ error: 'Failed to retrieve student progress' });
//   }
// };



// studentHelpers.ts

// export const calculateStudentScore = async (studentId: string) => {
//     const studentAnswers = await prisma.studentAnswer.findMany({
//       where: {
//         studentId: studentId
//       },
//       include: {
//         answers: true
//       }
//     });
  
//     let totalCorrect = 0;
//     let totalAttempts = 0;
  
//     for (const answer of studentAnswers) {
//       const correctAnswers = answer.answers.filter(a => a.rightAnswerFor !== null);
      
//       totalCorrect += correctAnswers.length;
//       totalAttempts += answer.answers.length;
//     }
  
//     const scorePercentage = totalCorrect / totalAttempts * 100;
  
//     return {
//       studentId,
//       totalCorrect,
//       totalAttempts,
//       scorePercentage
//     };
//   };
  
//   export const getStudentQuestionHistory = async (studentId: string) => {
//     const studentAnswers = await prisma.studentAnswer.findMany({
//       where: {
//         studentId: studentId
//       },
//       include: {
//         question: true,
//         answers: true
//       }
//     });
  
//     const questionHistory = studentAnswers.map(answer => ({
//       question: answer.question.name,
//       correctAnswer: answer.answers.find(a => a.rightAnswerFor !== null)?.name,
//       studentAnswer: answer.answers.find(a => a.student?.id === studentId)?.name
//     }));
  
//     return questionHistory;
//   };
  
//   export const getStudentProgress = async (studentId: string) => {
//     const studentAnswers = await prisma.studentAnswer.findMany({
//       where: {
//         studentId: studentId
//       },
//       include: {
//         answers: true,
//         question: true
//       }
//     });
  
//     const progress = studentAnswers.reduce((acc, answer) => {
//       const questionId = answer.question.id;
//       acc[questionId] = {
//         totalAttempts: answer.answers.length,
//         correctCount: answer.answers.filter(a => a.rightAnswerFor !== null).length
//       };
//       return acc;
//     }, {});
  
//     return progress;
//   };
  



// export const saveStudentAnswer = async (
//     studentId: string,
//     questionId: string,
//     questionSetId: string,
//     selectedAnswerId: string
//   ) => {
//     // Check if the selected answer is the correct one
//     const isCorrect = await prisma.answers.findFirst({
//       where: {
//         id: selectedAnswerId,
//         question: { id: questionId },
//         question: { rightAnswer: { some: { id: selectedAnswerId } } }, // Check if this answer is a correct answer
//       },
//     }) !== null;
  
//     // Save the student's answer
//     return prisma.studentAnswer.create({
//       data: {
//         studentId,
//         questionId,
//         questionSetId,
//         selectedAnswerId,
//         isCorrect,
//       },
//     });
//   };