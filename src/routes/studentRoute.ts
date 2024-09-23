import { validatePayload } from './../middleware/validate-payload';
import {Router} from "express"
import * as student from "../controllers/studentController"
import upload from '../utils/multer';

const studentRoute = Router();

studentRoute.post('/add', upload.single("photo"),validatePayload('student'),student.signUp)
studentRoute.post('/login', student.logIn)
studentRoute.post('/verifyOtp',student.VerifyOtp)
studentRoute.patch('/update/:id', upload.single("photoUrl"),validatePayload('student'), student.editStudentData)
studentRoute.post('logout', student.logout)
studentRoute.get('/:id', student.getStudentProfile)
studentRoute.post('/forgotPassword', student.forgotPassword)
studentRoute.post('/resetPassword', student.resetPassword)
studentRoute.get('/class/:id', student.getByClassId)
studentRoute.get('/:index', student.getByIndex )
studentRoute.delete('/:id', student.removeStudent)




export default studentRoute;

