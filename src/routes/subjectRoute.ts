import {Router} from "express"
import * as subjects from "../controllers/subjectController"


const subjectRoute = Router()

subjectRoute.post("/create", subjects.saveSubject );
subjectRoute.get("/", subjects.getAllSubjects);
subjectRoute.put("/update/:id", subjects.updateSubjectById);
subjectRoute.get("/:id", subjects.getSingleSubject);
subjectRoute.delete("/:id", subjects.deleteSubjectById);







export default subjectRoute;
