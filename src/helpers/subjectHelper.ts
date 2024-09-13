 import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { SubjectRequestDto, SubjectSchema } from "../validators/subjectSchema";

export const makeSubject = async(data: SubjectRequestDto)=>{

    const validate = SubjectSchema.safeParse(data);

    if(validate.success){
        const subject = await prisma.subject.create({
            data
        });
        return subject;
    }else{
        const errors = validate.error.issues.map(
            ({ message, path }) => `${path.join(".")}: ${message}`
          );
          throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
        }
    };
export const getSubjects = async () => {
  const subjects = await prisma.subject.findMany({
     
  });

  return subjects;
};
export const getSubjectById = async (id: string) => {
  const subject = await prisma.subject.findUnique({
    where: {
      id,
    },
   
    
  });
  return subject;
};

export const updateSubject = async (id: string, data: SubjectRequestDto) => {
  // const validate = BankSchema.parse(data);
  const subject = await prisma.subject.update({
    where: {
      id: id,
    },
    data: {
      name: data.name,
      description: data.description,
       
    },
  });
  return subject;
};

export const deleteSubject = async (id: string) => {
  const subject = await prisma.subject.delete({
    where: {
      id,
    },
  });
  return subject;
};
