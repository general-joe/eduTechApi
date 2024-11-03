import { authenticateJWT } from './../utils/jsonwebtoken';
import { NextFunction, Request, Response } from "express";
import { jwtDecode } from "jwt-decode";
import cloudinary from "../utils/cloudinary";

import { HttpStatus } from "../utils/http-status";
import HttpException from "../utils/http-error";
import { ErrorResponse } from "../utils/types";
import {generateOtp, sendOtpEmail } from "../utils/otpSender"
import { studentData } from "../validators/studentSchema";
import { 
    createStudent, 
    signIn, 
    getstudentById, 
    updateStudent,
    getAllstudentByClassId,
    getstudentByIndex,
    deleteStudent, 
    getstudentByEmail,
    getAllStudent,
    verifyOtp
} from "../helpers/studentHelper";
 import { setInvalidToken, UserPayload } from "../utils/jsonwebtoken";


export const signUp = async (req: Request,res: Response,next: NextFunction) => {
    try {
    const data  = req.body satisfies studentData;
    const photo = req.file ? req.file.path : undefined;
    const picture = {
      photoUrl: "",
      photokey: "",
    };
    if (photo) {
      const uploaded = await cloudinary.uploader.upload(photo, {
        folder: "students/",
      });
      if (uploaded) {
        picture.photoUrl = uploaded.secure_url;
        picture.photokey = uploaded.public_id;
      }
    }
      const student = await createStudent(data, picture);
      res.status(HttpStatus.CREATED).json({
        student
      });
    } catch (error) {
      const err = error as ErrorResponse; 
      next(
        new HttpException(
          err.status || HttpStatus.INTERNAL_SERVER_ERROR,
          err.message
        )
      );
    }
  };
  
  export const logIn = async (req: Request,res: Response,next: NextFunction) => {
    try{
        const { email, password} = req.body;
        const student = await signIn(email, password)
        const otp = generateOtp();
    
        await updateStudent(student.id, {
          otp,
        });
    
        await sendOtpEmail(email, otp);
    
        res.status(HttpStatus.OK).json({
          message: "OTP sent to your email. Please verify to complete login.",
        });
        res.status(HttpStatus.OK).json({message: "Logged In"})
      } catch (error) {
        const err = error as ErrorResponse;
        next(
          new HttpException(
            err.status || HttpStatus.INTERNAL_SERVER_ERROR,
            err.message
          )
        );
      }
};

export const getStudentProfile = async(req: Request, res: Response, next: NextFunction)=>{
  try{
    const authHeader = req.header("Authorization")
    if(!authHeader){
      return res.status(HttpStatus.FORBIDDEN).json({message: "Token not provided"})
    }else{
      const token = authHeader.split(" ")[1]
      if(!token){
        return res.status(HttpStatus.FORBIDDEN).json({message: "Invalid token"})
      }else{
        let decoded: UserPayload & {exp: number}
        try{
          decoded = jwtDecode<UserPayload & {exp: number}>(token)

        }catch(error){
          return res.status(HttpStatus.UNAUTHORIZED).json({message: "INvalid token"})
        }
        const currentTime = Date.now()/1000
        if(decoded.exp < currentTime){
          return res.status(HttpStatus.UNAUTHORIZED).json({message: "Token expired"})

        }else{
          const student = await getstudentById(decoded.id);
          if(!student){
            return res.status(HttpStatus.NOT_FOUND).json({message: "Student not found"})
          }else{
            return res.status(HttpStatus.OK).json(student);
          }
        }
      }
     
    }

  }catch(error){
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status ||HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    )

  }
    
        
};

export const getStudents = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const students = await getAllStudent();
      res.status(HttpStatus.OK).json({ students });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
}

export const getByClassId = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const { id } = req.params;
      const students = await getAllstudentByClassId(id);
      res.status(HttpStatus.OK).json({ students });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
}

export const getByIndex = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const { index } = req.params;
      const student = await getstudentByIndex(index);
      res.status(HttpStatus.OK).json({ student });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
}

export const editStudentData = async(req: Request, res: Response, next: NextFunction)=>{
  try{
    const photo = req.file ? req.file.path : undefined;
    const picture = {
      photoUrl: "",
      photokey: "",
    };
    if (photo) {
      const uploaded = await cloudinary.uploader.upload(photo, {
        folder: "students/",
      });
      if (uploaded) {
        picture.photoUrl = uploaded.secure_url;
        picture.photokey = uploaded.public_id;
      }
    }
      const { id } = req.params;
      const data = req.body;
      const student = await updateStudent(id, data);
      res.status(HttpStatus.OK).json({ message: "Student updated successfully", student });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
}

export const removeStudent = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const { id } = req.params;
      await deleteStudent(id);
      res.status(HttpStatus.OK).json({ message: "Student deleted successfully" });
  } catch (error) {
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
}


export const logout = async(req: Request, res: Response, next:NextFunction)=>{
    try {
       setInvalidToken();
       res.status(HttpStatus.OK).json({ message: "Logout successful" });
    } catch (error) {
      const err = error as ErrorResponse;
      next(
        new HttpException(
          err.status || HttpStatus.INTERNAL_SERVER_ERROR,
          err.message
        )
      );
    }
  };
     
export const VerifyOtp = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { id } = req.params;
      const {otp} = req.body
      const token = await verifyOtp(id, otp);
      res.status(200).json({ message: "OTP verified successfully", token });
    } catch (error) {
      next(error);
    }
  };
  



export const forgotPassword = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const { email } = req.body;
      const student = await getstudentByEmail(email);
      if(student){
        const otp = generateOtp();
        await updateStudent(student.id, {otp});
        await sendOtpEmail(email, otp);
        res.status(HttpStatus.OK).json({message: "OTP sent to your email. Please verify to reset your password."})
      }else{
        res.status(HttpStatus.NOT_FOUND).json({message: "No user found with this email."})
      }
  }catch(error){
      const err = error as ErrorResponse;
      next(
        new HttpException(
          err.status || HttpStatus.INTERNAL_SERVER_ERROR,
          err.message
        )
      );
  }
}

export const resetPassword = async(req: Request, res: Response, next: NextFunction)=>{
  try{
      const { email, otp, newPassword } = req.body;
      const student = await getstudentByEmail(email);
      if(student && student.otp === otp){
        await updateStudent(student.id, {password: newPassword});
        res.status(HttpStatus.OK).json({message: "Password reset successful."})
      }else{
        res.status(HttpStatus.NOT_FOUND).json({message: "No user found with this email or incorrect OTP."})
      }
  }catch(error){
      const err = error as ErrorResponse;
      next(
        new HttpException(
          err.status || HttpStatus.INTERNAL_SERVER_ERROR,
          err.message
        )
      );
  }
}
