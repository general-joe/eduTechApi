import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import subjectRoute from "./subjectRoute";
import studentRoute from "./studentRoute";

import answerRoute from "./answerRoute";

import questionRouter from "./questionRouter";
import tutorRouter from "./tutorRoute";
import materialRoute from "./materialRoute";
import questionSetRouter from "./questionSetRouter";
 import studentAnswerRouter from "./studentAnswerRouter";
import gradeRoute from "./gradeRoute";
import resultsRouter from "./resultsRouter";

const mainRouter = Router();

mainRouter.use("/students", studentRoute);
mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/subjects", subjectRoute);
mainRouter.use("/tutors", tutorRouter);
mainRouter.use("/answers", answerRoute);
mainRouter.use("/materials", materialRoute);
mainRouter.use("/students-answer", studentAnswerRouter);
mainRouter.use("/question-sets",questionSetRouter);
mainRouter.use("/grades", gradeRoute)
mainRouter.use("/results/",resultsRouter)
mainRouter.use("/questions", questionRouter);
mainRouter.use("/grads", gradeRoute);

export default mainRouter;
