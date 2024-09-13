import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";
import questionRouter from "./questionRouter";

const mainRouter = Router();

mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);
mainRouter.use("/questions", questionRouter);
export default mainRouter;
