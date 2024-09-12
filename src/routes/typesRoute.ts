import { validatePayload } from './../middleware/validate-payload';
import {Router} from "express"
import * as types from "../controllers/typesController"

const typesRoute = Router();

typesRoute.post('/save', validatePayload('types'),types.saveTypes)
typesRoute.get('/', types.getTypes)
typesRoute.get('/:id', types.getTypeById)
typesRoute.patch('/:id', validatePayload('types'), types.editTypes)
typesRoute.delete('/:id', types.removeTypes)




export default typesRoute;

