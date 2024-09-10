import {Router} from "express"
import typesRoute from "./typesRoute"
import subjectRoute from "./subjectRoute";

const mainRouter = Router();

mainRouter.use('/types', typesRoute)
mainRouter.use('/subjects', subjectRoute)


export default mainRouter;