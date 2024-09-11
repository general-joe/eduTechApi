import { Router } from "express";
import { validatePayload } from "../middleware/validate-payload";
import {
  updateClass,
  getAllClass,
  getClassbyId,
  addClass,
  deleteClass,
} from "../controllers/classesController";
const classesRouter = Router();

classesRouter.post("/add",validatePayload('Classes'), addClass);
classesRouter.get("/", getAllClass);
classesRouter.get("/:id", getClassbyId);
classesRouter.put("/update/:id",validatePayload('Classes'), updateClass);
classesRouter.delete("/:id", deleteClass);
export default classesRouter;
