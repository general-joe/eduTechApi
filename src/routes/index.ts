import { Router } from "express";
import typesRoute from "./typesRoute";
import classesRouter from "./classesRouter";

const mainRouter = Router();

mainRouter.use("/types", typesRoute);
mainRouter.use("/classes", classesRouter);

export default mainRouter;
