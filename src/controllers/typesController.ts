import { Request, Response, NextFunction } from "express";
import { QuestionType } from "../validators/typeSchema";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import { 
    createTypes,
    getAllTypes,
    updateTypes,
    deleteTypes,
    getTypesById,
     

} from "../helpers/typesHelper";


export const saveTypes = async (req: Request,res: Response,next: NextFunction) => {
    try {
      const data = req.body satisfies QuestionType;
      const types = await createTypes(data);
      res.status(HttpStatus.CREATED).json({ types });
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
  
  export const getTypes = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const types = await getAllTypes();
      res.status(HttpStatus.OK).json({ types });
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

  export const editTypes = async(req: Request, res: Response, next: NextFunction) => {
    try{
        const data = req.body satisfies(QuestionType)
        const {id} = req.params
        const types = await updateTypes(id, data)
        res.status(HttpStatus.OK).json({types})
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
  
  export const getTypeById = async(req: Request, res: Response, next: NextFunction) => {
    try{
        const {id} = req.params
        const types = await getTypesById(id)
        res.status(HttpStatus.OK).json({types})
        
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

  export const removeTypes = async(req: Request, res: Response, next: NextFunction)=>{
    try{
        const {id} = req.params
        await deleteTypes(id)
        res.status(HttpStatus.NO_CONTENT).json({message: "types deleted"})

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