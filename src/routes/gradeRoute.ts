import { Router } from "express";
import * as grades from "../controllers/gradeController";
import { validatePayload } from "../middleware/validate-payload";

const gradeRoute = Router();

gradeRoute.post("/create", validatePayload("grade"), grades.saveGrade);
gradeRoute.get("/", grades.getAllGrades);
gradeRoute.put("/update/:id", grades.updateGradeById);
gradeRoute.get("/:id", grades.getSingleGrade);
gradeRoute.delete("/:id", grades.deleteGradeById);

export default gradeRoute;