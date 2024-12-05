import { Router } from "express";
import * as grades from "../controllers/gradeController";
import { validatePayload } from "../middleware/validate-payload";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";

const gradeRoute = Router();

gradeRoute.post(
  "/create",
  validatePayload("grade"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  grades.saveGrade
);
gradeRoute.get("/", authenticateJWT, grades.getAllGrades);
gradeRoute.put(
  "/update/:id",
  validatePayload("subject"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  grades.updateGradeById
);
gradeRoute.get("/:id", authenticateJWT, grades.getSingleGrade);
gradeRoute.delete(
  "/:id",
  authenticateJWT,
  authorizeRole(["tutor"]),
  grades.deleteGradeById
);
gradeRoute.post(
  "/assignGrade/:studentId/:questionSetId/:subjectId",
  authenticateJWT,
  grades.createStudentSubjectGrade
);

export default gradeRoute;
