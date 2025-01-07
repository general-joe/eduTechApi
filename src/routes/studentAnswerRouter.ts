import { Router } from "express";
import {
  saveStudentAnswer,
  getStudentScoreForQuestionSet,
  getStudentAnswersForQuestionSet,
  getStudentsWhoAttemptedQuestionSet,
} from "../controllers/studentAnswerController";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
const studentAnswerRouter = Router();

studentAnswerRouter.use(authenticateJWT);
studentAnswerRouter.post(
  "/answers",
  authorizeRole(["student"]),
  saveStudentAnswer
);
studentAnswerRouter.get(
  "/score/:studentId/:questionSetId",
  getStudentScoreForQuestionSet
);
studentAnswerRouter.get(
  "/answers/:studentId/:questionSetId",
  getStudentAnswersForQuestionSet
);
studentAnswerRouter.get(
  "/attempted-students/:questionSetId",
  authorizeRole(["tutor"]),
  getStudentsWhoAttemptedQuestionSet
);




export default studentAnswerRouter;
