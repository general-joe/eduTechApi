import { Request, Response, NextFunction } from "express";
import { Answers } from "../validators/answerSchema";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";

import {
    saveAnswers,
    getAnswerById,
    getAnswerByTypeId,
    getAnswerByQuestionId,
    updateAnswer,
    deleteAnswer,
    getAnswers,
}from "../helpers/answersHelper"

export const saveAnswer = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const data = req.body satisfies Answers;
        const answer = await saveAnswers(data);
        res.status(HttpStatus.CREATED).json({ answer });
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

export const getAnswer = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const answer = await getAnswers();
        res.status(HttpStatus.OK).json({ answer });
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

export const getAnswersById = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const id = req.params.id;
        const answer = await getAnswerById(id);
        res.status(HttpStatus.OK).json({ answer });

    }catch(error){
        const err = error as ErrorResponse;
        next(
            new HttpException(
                err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                err.message
            )
        )
    }
}

export const getAnswersByTypeId = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const id = req.params.id;
        const answer = await getAnswerByTypeId(id);
        res.status(HttpStatus.OK).json({ answer });
        
    }catch(error){
        const err = error as ErrorResponse;
        next(
            new HttpException(
                err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                err.message
            )
        )
    }
}

export const getAnswersByQuestionId = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const questionId = req.params.id;
        const answer = await getAnswerByQuestionId(questionId);
        res.status(HttpStatus.OK).json({ answer });
        
    }catch(error){
        const err = error as ErrorResponse;
        next(
            new HttpException(
                err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                err.message
            )
        )
    }
}

export const updateAnswers = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const id = req.params.id;
        const data = req.body
        const answer = await updateAnswer(id, data );
        res.status(HttpStatus.OK).json({ message: "Updated Successfully",answer });
        
    }catch(error){
        const err = error as ErrorResponse;
        next(
            new HttpException(
                err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                err.message
            )
        )
    }
}

export const deleteAnswers = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const typeId = req.params.id;
        const answer = await deleteAnswer(typeId);
        res.status(HttpStatus.OK).json({message: "Answer deleted"});
        
    }catch(error){
        const err = error as ErrorResponse;
        next(
            new HttpException(
                err.status || HttpStatus.INTERNAL_SERVER_ERROR,
                err.message
            )
        )
    }
}


