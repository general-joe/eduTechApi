import {Router} from "express"
import * as types from "../controllers/typesController"

const typesRoute = Router();

typesRoute.post('/save', types.saveTypes)
typesRoute.get('/', types.getTypes)
typesRoute.get('/:id', types.getTypeById)
typesRoute.patch('/:id', types.editTypes)
typesRoute.delete('/:id', types.removeTypes)




export default typesRoute;

