import {Router} from "express"
import * as types from "../controllers/typesController"
import { validatePayload } from "../middleware/validate-payload";


const typesRoute = Router();

typesRoute.post('/save', validatePayload('types'), types.saveTypes)
typesRoute.get('/', types.getTypes)
typesRoute.get('/:id', types.getTypeById)
typesRoute.patch('/:id', types.editTypes)
typesRoute.delete('/:id', types.removeTypes)




export default typesRoute;

