import { Router } from "express";
import { validatePayload } from "../middleware/validate-payload";
import {
  createQuestion,
  updateQuestion,
  deletequestion,
  getAllQuestion,
  getQuestionById,
} from "../controllers/questionController";
const questionRouter = Router();

questionRouter.post("/add", validatePayload("Question"), createQuestion);
questionRouter.get("/", getAllQuestion);
questionRouter.get("/:id", getQuestionById);
questionRouter.put("/update/:id", validatePayload("Question"), updateQuestion);
questionRouter.delete("/:id", deletequestion);
export default questionRouter;
