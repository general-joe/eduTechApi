import { Router } from "express";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
import { validatePayload } from "../middleware/validate-payload";
import {
  updateClass,
  getAllClass,
  getClassbyId,
  addClass,
  deleteClass,
} from "../controllers/classesController";

const classesRouter = Router();

classesRouter.post(
  "/add",
  validatePayload("Classes"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  addClass
);
classesRouter.get(
  "/",
  authenticateJWT,
  authorizeRole(["tutor", "student"]),
  getAllClass
);
classesRouter.get("/:id", getClassbyId);
classesRouter.put(
  "/update/:id",
  validatePayload("Classes"),
  authenticateJWT,
  authorizeRole(['tutor', 'student']),
  updateClass
);
classesRouter.delete(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor"]),
  deleteClass
);
export default classesRouter;
