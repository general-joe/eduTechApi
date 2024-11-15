import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import subjectRoute from "./subjectRoute";
import studentRoute from "./studentRoute";

import answerRoute from "./answerRoute";

import questionRouter from "./questionRouter";
import tutorRouter from "./tutorRoute";
import materialRoute from "./materialRoute";

const mainRouter = Router();

mainRouter.use("/students", studentRoute);
mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/subjects", subjectRoute);
mainRouter.use("/tutors", tutorRouter);
mainRouter.use("/answers", answerRoute);
mainRouter.use("/materials", materialRoute);

mainRouter.use("/questions", questionRouter);

export default mainRouter;
