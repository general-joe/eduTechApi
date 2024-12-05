import { Router } from "express";
import * as subjects from "../controllers/subjectController";
import { validatePayload } from "../middleware/validate-payload";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";

const subjectRoute = Router();

subjectRoute.post(
  "/create",
  validatePayload("subject"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  subjects.saveSubject
);
subjectRoute.get("/",authenticateJWT, subjects.getAllSubjects);
subjectRoute.put(
  "/update/:id",
  validatePayload("subject"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  subjects.updateSubjectById
);
subjectRoute.get("/:id", authenticateJWT, subjects.getSingleSubject);
subjectRoute.delete(
  "/:id", authenticateJWT,
  authorizeRole(["tutor"]),
  subjects.deleteSubjectById
);

export default subjectRoute;
