import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import subjectRoute from "./subjectRoute";

import answerRoute from "./answerRoute";

import questionRouter from "./questionRouter";


const mainRouter = Router();

mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/subjects", subjectRoute);

mainRouter.use("/answers", answerRoute)

mainRouter.use("/questions",questionRouter)


export default mainRouter;
