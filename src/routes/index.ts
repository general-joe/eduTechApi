import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import subjectRoute from "./subjectRoute";
import studentRoute from "./studentRoute";

import answerRoute from "./answerRoute";

import questionRouter from "./questionRouter";
import gradeRouter from "./gradeRoute"


const mainRouter = Router();

mainRouter.use("/students", studentRoute)
mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/subjects", subjectRoute);

mainRouter.use("/answers", answerRoute)

mainRouter.use("/questions",questionRouter)
mainRouter.use("/grades", gradeRouter )


export default mainRouter;
