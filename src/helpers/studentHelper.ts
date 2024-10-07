import prisma from "../utils/prisma";
import HttpException from '../utils/http-error';
import { HttpStatus } from '../utils/http-status';
import { studentSchema,studentData  } from '../validators/studentSchema';
import * as bcrypt from "../utils/bcrypt"
import {  signToken } from "../utils/jsonwebtoken";
import { student } from "@prisma/client";
import cloudinary from "../utils/cloudinary";

export const createStudent = async (data: studentData, picture: {photoUrl: string, photokey: string}) => {
    const validated = studentSchema.safeParse(data)
    if(!validated.success){
        const errors = validated.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
        );
        throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }else{
        const check = await prisma.student.findFirst({
            where:{
              email: data.email
              }
        })
        if(check){
            throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "student already exists");
        }else{
            
            const hashedPassword = await bcrypt.hash(data.password)
            const student = await prisma.student.create({
            data: {
                ...data,
                password: hashedPassword,
                photoUrl: picture.photoUrl,
                photokey: picture.photokey
            }
           })
           const {password, ...restudents} = student
           return restudents
        }
}}

export const getstudentById = async(id: string)=>{
    const student = await prisma.student.findUnique({
        where: {
            id
        }
    })
    if(!student){
        throw new HttpException(HttpStatus.NOT_FOUND, "student not found");
    }else{
        return student;
    }

}


export const signIn = async(email: string, password: string) => {
    const student = await prisma.student.findUnique({
        where: {
            email
        }
    })
    if(!student){
        throw new HttpException(HttpStatus.NOT_FOUND, "student not found");

    }else{
        const checkPassword = await bcrypt.compare(password, student.password)
        if(!checkPassword){
            throw new HttpException(HttpStatus.UNAUTHORIZED, "Invalid email or password");

        }else{
            return student;
        }
    }

}
export const getAllStudent = async()=>{
    const students = await prisma.student.findMany({
        include:{
            class: true
        }
    })
    if(!students){
        throw new HttpException(HttpStatus.NOT_FOUND, "No students found")
    }else{
        return students;
    }
}


export const getAllstudentByClassId = async(id: string)=>{
    const students = await prisma.student.findMany({
        where: {
            classId: {
                in: [id]
            }
        },
        include:{
            class: true
        }
    })
    if(!students){
        throw new HttpException(HttpStatus.NOT_FOUND, "No students found in this class");
    }else{
        return students;
    }
    
}

export const getstudentByIndex = async(index: string)=>{
    const student = await prisma.student.findFirst({
        where:{
            indexNumber: index
        }
    })
    if(!student){
        throw new HttpException(HttpStatus.NOT_FOUND, "No student found")
    }else{
        return student
    }
}

export const getstudentByEmail = async(email: string)=>{
    const student = await prisma.student.findFirst({
        where:{
            email
        }
    })
    if(!student){
        throw new HttpException(HttpStatus.NOT_FOUND, "No student found with this email")
    }else{
        return student
    }

}

  
export const updateStudent = async(id: string, data: Partial <student>,
    picture?: { photoUrl: string; photoKey: string })=>{
    const student = await prisma.student.findUnique({
        where: {
            id
        }
    })
    if(!student){
        throw new HttpException(HttpStatus.NOT_FOUND, "student not found");
    }else{
        if(picture){
           
            if(student.photokey){
                await cloudinary.uploader.destroy(student.photokey)
            }
            data.photoUrl = picture.photoUrl;
            data.photokey = picture.photoKey;
        }

        if (data.password) {
            const hashedPassword = await bcrypt.hash(data.password);
            if (!hashedPassword) {
              throw new HttpException(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Error hashing password"
              );
            }
            data.password = hashedPassword;
          }
          const updatedStudent = await prisma.student.update({
            where: { id },
            data: data,
          });
          const { password, ...restudent } = updatedStudent
        return restudent
    }


}

export const deleteStudent = async(id: string)=>{
    const check = await prisma.student.findUnique({
        where:{
        id
    }
})
    if(!check){
        throw new HttpException(HttpStatus.NOT_FOUND, "student not found");
    }else{
        const student = await prisma.student.delete({where:{id}});
        return student;
    }
}


export const verifyOtp = async (email: string, otp: string) => {
    const student = await prisma.student.findFirst({ where: { email } });
  
    if (!student) {
      throw new HttpException(HttpStatus.UNAUTHORIZED, "Invalid OTP or Student not found");
    }
  
    // Check if the OTP matches
    if (student.otp !== otp) {
      throw new HttpException(HttpStatus.UNAUTHORIZED, "Invalid OTP");
    }
  
    // Generate a JWT token if OTP is correct
    const token = signToken({ id: student.id,role:'student' });
  
    // Clear the OTP from the database after successful verification
    await prisma.student.update({
        where: {
            id: student.id
        },
        data: { otp: null },
        
    });
  
    return token;
  };
