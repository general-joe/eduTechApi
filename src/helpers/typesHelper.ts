import { validatePayload } from './../middleware/validate-payload';
import prisma from "../utils/prisma";
import HttpException from '../utils/http-error';
import { HttpStatus } from '../utils/http-status';
import { typesSchema, Questiontype } from '../validators/typeSchema';



export const createTypes = async(data: Questiontype)=>{

    const validate = typesSchema.safeParse(data);

    if(!validate.success){  
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }else{
            const check = await prisma.types.findFirst({
                where:{
                    name: data.name
                },
            })
            if(check){
                throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "Type already exists");
            }else{
                const types = await prisma.types.create({
                    data
                });
                return types
            }
           

        }
           
};

export const getAllTypes = async()=>{
    const types = await prisma.types.findMany();
    return types;
};

export const updateTypes = async(id: string, data: Questiontype)=>{
    const validate = typesSchema.safeParse(data);
    if(!validate.success){
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }else{
            const check = await prisma.types.findUnique({where:{
                id
            }})
            if(!check){
                throw new HttpException(HttpStatus.NOT_FOUND, "Type not found");
    
            }else{
                const types = await prisma.types.update({
                    where: {id},
                    data
                });
                return types;
        }
       
    }
}

export const deleteTypes = async(id: string)=>{
    const check = await prisma.types.findUnique({where:{
        id
    }})
    if(!check){
        throw new HttpException(HttpStatus.NOT_FOUND, "Type not found");

    }else{
        const types = await prisma.types.delete({where:{id}});
        return types;

    }
   
}

export const getTypesById = async(id: string)=>{
    const types = await prisma.types.findUnique({where:{
        id
    }})
    if(!types){
        throw new HttpException(HttpStatus.NOT_FOUND, "Type not found");

    }else{
        return types;
    }
        
}

