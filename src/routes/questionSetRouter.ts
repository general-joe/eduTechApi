import { Router } from "express";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
import { validatePayload } from "../middleware/validate-payload";
import {
  createQuestionSet,
  updateQuestionSet,
  deleteQuestionSet,
  getAllQuestionSet,
  getQuestionSetById,
  addQuestionsToQuestionSet,
  removeQuestionsFromQuestionSet,
  questionSetStatus,
  activateQuestionSet,
  getAllQuestionSetsForClass,
} from "../controllers/questionSetController"; // You would implement these functions in questionSetController

const questionSetRouter = Router();

// Create a new QuestionSet
questionSetRouter.post(
  "/add",
  validatePayload("QuestionSet"), // Assuming the validation schema name is CreateQuestionSetRequestDto
  authenticateJWT,
  authorizeRole(["tutor"]),
  createQuestionSet
);

// Get all QuestionSets
questionSetRouter.get(
  "/",
  authenticateJWT,
  authorizeRole(["tutor", "student"]), // Assuming both tutor and student can view the question sets
  getAllQuestionSet
);

// Get a single QuestionSet by ID
questionSetRouter.get(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getQuestionSetById
);

// Update an existing QuestionSet
questionSetRouter.put(
  "/update/:id",
  validatePayload("QuestionSet"), // Assuming the validation schema name is UpdateQuestionSetRequestDto
  authenticateJWT,
  authorizeRole(["tutor"]),
  updateQuestionSet
);

// Delete a QuestionSet
questionSetRouter.delete(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor"]),
  deleteQuestionSet
);

questionSetRouter.put(
  "/:id/add-question",
  authenticateJWT,
  authorizeRole(["tutor"]),
  addQuestionsToQuestionSet
);

questionSetRouter.put(
  "/:id/remove-question",
  authenticateJWT,
  authorizeRole(["tutor"]),
  removeQuestionsFromQuestionSet
);
questionSetRouter.put(
  "/activate/:id",
  validatePayload("QuestionSet"), // Assuming the validation schema name is UpdateQuestionSetRequestDto
  authenticateJWT,
  authorizeRole(["tutor"]),
  activateQuestionSet
);

questionSetRouter.get(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getAllQuestionSetsForClass
);

questionSetRouter.get(
  "/status",
  authenticateJWT,
  authorizeRole(["tutor"]),
  questionSetStatus
);
export default questionSetRouter;
