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
  getRightAnswers,
} from "../controllers/questionController";
const questionRouter = Router();

questionRouter.post("/add", validatePayload("Question"), createQuestion);
questionRouter.get("/", getAllQuestion);
questionRouter.get("/:id", getQuestionById);
questionRouter.put("/update/:id", validatePayload("Question"), updateQuestion);
questionRouter.delete("/:id", deletequestion);
questionRouter.put("/:id/right-answers/replace", replaceRightAnswers);
questionRouter.put("/:id/right-answers/add", addRightAnswers);
questionRouter.delete("/:id/right-answers/delete",deleteRightAnswers);
questionRouter.get("/:id/right-answers", getRightAnswers);

export default questionRouter;
