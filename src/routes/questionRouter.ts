import { Router } from "express";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
import { validatePayload } from "../middleware/validate-payload";
import {
  createQuestion,
  updateQuestion,
  deletequestion,
  getAllQuestion,
  getQuestionById,
  // replaceRightAnswers,
  // addRightAnswers,
  // deleteRightAnswers,
  // getRightAnswers,
  saveQuestionAndOptions,
  getQuestionsByTypeAndSubjectId,
} from "../controllers/questionController";
import { getAllQuestionByQuestionSetId } from "../helpers/questionHelper";
const questionRouter = Router();

questionRouter.post(
  "/add",
  validatePayload("Question"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  createQuestion
);
questionRouter.get(
  "/",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getAllQuestion
);
questionRouter.get(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getQuestionById
);
questionRouter.put(
  "/update/:id",
  validatePayload("Question"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  updateQuestion
);
questionRouter.delete(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor"]),
  deletequestion
);
// questionRouter.put(
//   "/:id/right-answers/replace",
//   authenticateJWT,
//   authorizeRole(["tutor"]),
//   replaceRightAnswers
// );
// questionRouter.put(
//   "/:id/right-answers/add",
//   authenticateJWT,
//   authorizeRole(["tutor"]),
//   addRightAnswers
// );
// questionRouter.delete(
//   "/:id/right-answers/delete",
//   authenticateJWT,
//   authorizeRole(["tutor"]),
//   deleteRightAnswers
// );
// questionRouter.get(
//   "/:id/right-answers",
//   authenticateJWT,
//   authorizeRole(["tutor"]),
//   getRightAnswers
// );

questionRouter.post(
  "/save",
  authenticateJWT,
  authorizeRole(["tutor"]),
  saveQuestionAndOptions
);
questionRouter.get(
  "/questions-by-questionset/:questionsetid",
  authenticateJWT,
  authorizeRole(["tutor"]),
  getAllQuestionByQuestionSetId
);

questionRouter.get(
  "/type-subject",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getQuestionsByTypeAndSubjectId
);
export default questionRouter;
