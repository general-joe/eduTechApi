import { Router } from "express";
import { validatePayload } from "../middleware/validate-payload";
import {
  createQuestion,
  updateQuestion,
  deletequestion,
  getAllQuestion,
  getQuestionById,
  replaceRightAnswers,
  addRightAnswers,
  deleteRightAnswers,
} from "../controllers/questionController";
const questionRouter = Router();

questionRouter.post("/add", validatePayload("Question"), createQuestion);
questionRouter.get("/", getAllQuestion);
questionRouter.get("/:id", getQuestionById);
questionRouter.put("/update/:id", validatePayload("Question"), updateQuestion);
questionRouter.delete("/:id", deletequestion);
questionRouter.put("/replace/:id", replaceRightAnswers);
questionRouter.put("/addanswer/:id", addRightAnswers);
questionRouter.delete("/answer/:id");
export default questionRouter;
