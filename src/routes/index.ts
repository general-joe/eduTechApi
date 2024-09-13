import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import subjectRoute from "./subjectRoute";

const mainRouter = Router();

mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/subjects", subjectRoute);

export default mainRouter;
