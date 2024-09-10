import { Router } from "express";
import subjectRoute from "./subjectRoute";

const mainRouter = Router();

mainRouter.use("/subjects", subjectRoute);

export default mainRouter;
