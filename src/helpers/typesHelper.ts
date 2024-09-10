import prisma from "../utils/prisma";
import HttpException from '../utils/http-error';
import { HttpStatus } from '../utils/http-status';
import { typesSchema, QuestionType } from '../validators/typeSchema';


export const createTypes = async(data: QuestionType)=>{

    const validate = typesSchema.safeParse(data);

    if(validate.success){
        const types = await prisma.types.create({
            data
        });
        return types;
    }else{
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }
    };

export const getAllTypes = async()=>{
    const types = await prisma.types.findMany();
    return types;
};

export const updateTypes = async(id: string, data: QuestionType)=>{
    const validate = typesSchema.safeParse(data);
    if(validate.success){
        const types = await prisma.types.update({
            where: {id},
            data
        });
        return types;
    }else{
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    
    }
}

export const deleteTypes = async(id: string)=>{
    const types = await prisma.types.delete({where:{id}});
    return types;
}

export const getTypesById = async(id: string)=>{
    const types = await prisma.types.findUnique({where:{id}});
    return types;
}

