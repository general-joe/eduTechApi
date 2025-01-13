import { Router } from "express";
import {
  computeResultsController,
  DeleteResults,
  getResults,
  getResultsByStudentIdController,
} from "../controllers/studentAnswerController";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";

const resultsRouter = Router();
resultsRouter.use(authenticateJWT);
resultsRouter.get(
  "/compute/:questionSetId",
  authorizeRole(["tutor"]),
  computeResultsController
);
resultsRouter.get(
  "/:questionSetId",
  authorizeRole(["tutor"]),
  getResults
);

resultsRouter.delete(
  "/:resultsId",
  authorizeRole(["tutor"]),
  DeleteResults
);
resultsRouter.get(
  "/student/:studentId",
  authorizeRole(["student"]),
  getResultsByStudentIdController
);


export default resultsRouter