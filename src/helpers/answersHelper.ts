import prisma from "../utils/prisma";
import HttpException from '../utils/http-error';
import { HttpStatus } from '../utils/http-status';
import { Answers, answerSchema} from "../validators/answerSchema";

export const saveAnswers = async(data:Answers )=>{
    const validate = answerSchema.safeParse(data)
    if(!validate.success){
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }else{
            const check = await prisma.answers.findFirst({
                where:{
                    name: data.name,
                    typeId: data.typeId,
                    questionId: data.questionId
                }
            })
            if(check){
                throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "Answer for this question already exists")
            }else{
                const answer = await prisma.answers.create({
                    data: validate.data
                })
                return answer
            } 
                 
    }

}

export const getAnswers = async()=>{
    const answer = await prisma.answers.findMany();
    return answer
}

export const updateAnswer = async(id:string, data: Answers)=>{
    const validate = answerSchema.safeParse(data)
    if(!validate.success){
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }else{
                const answer = await prisma.answers.findUnique({
                    where: {
                        id
                    }
                })
                if(!answer){
                    throw new HttpException(HttpStatus.NOT_FOUND, "Answer not found")
                }else{
                    const updatedAnswer = await prisma.answers.update({
                        where: {
                            id
                        },
                        data
                    })
                    return updatedAnswer;
                }
            }
 }


export const deleteAnswer = async(id: string)=>{
    const answer = await prisma.answers.delete({
        where:{
            id
        }
    })
    if(!answer){
        throw new HttpException(HttpStatus.NOT_FOUND, "Answer not found")
    }else{
        return answer
    }
}

export const getAnswerById = async(id: string)=>{
    const answer = await prisma.answers.findUnique({
        where:{
            id
        }
    })
    if(!answer){
        throw new HttpException(HttpStatus.NOT_FOUND, "Answer not found")
    }else{
        return answer
    }
 
}

export const getAnswerByQuestionId = async(id: string)=>{
    const answer = await prisma.question.findUnique({
        where:{
            id
        },
        select:{
            answers: true
        }
    })
    if(!answer){
        throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "Answer not found for this Question")
    }else{
        return answer
    }
}


export const getAnswerByTypeId = async(id: string)=>{
    const answer = await prisma.types.findUnique({
        where:{
            id
        },
        select:{
           answer: true
        }
})
    if(!answer){
        throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "Answer not found for this type")
    }else{
        return answer
    }
    
}