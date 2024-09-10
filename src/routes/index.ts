import {Router} from "express"
import typesRoute from "./typesRoute"

const mainRouter = Router();

mainRouter.use('/types', typesRoute)


export default mainRouter;