import { validatePayload } from './../middleware/validate-payload';
import {Router} from "express"
import * as answer from "../controllers/answersController"

const answerRoute = Router();

answerRoute.post('/save', validatePayload('answers'),answer.saveAnswer)
answerRoute.get('/', answer.getAnswer)
answerRoute.get('/:id', answer.getAnswersById)
answerRoute.get('/type/:id', answer.getAnswersByTypeId)
answerRoute.get('/question/:id', answer.getAnswersByQuestionId)
answerRoute.patch('/:id', validatePayload('answers'), answer.updateAnswers)
answerRoute.delete('/:id', answer.deleteAnswers)





export default answerRoute;

