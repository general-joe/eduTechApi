import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { ErrorResponse } from "../utils/types";
import { SubjectRequestDto, SubjectSchema, UpdateSubjectRequestDto, UpdateSubjectSchema } from "../validators/subjectSchema";

export const makeSubject = async (data: SubjectRequestDto) => {
  try {
    const validate = SubjectSchema.safeParse(data);

    if (!validate.success) {
      const errors = validate.error.issues.map(
        ({ message, path }) => `${path.join(".")}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    } else {
      const check = await prisma.subject.findFirst({
        where: {
          name: data.name,
        },
      });
      if (check) {
        throw new HttpException(HttpStatus.UNPROCESSABLE_ENTITY, "Subject already exist");
      } else {
        const subject = await prisma.subject.create({
          data,
        });
        return subject;
      }
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error occur for creating subjects"
    );
  }
};

export const getSubjects = async () => {
  try {
    const subjects = await prisma.subject.findMany({});

    return subjects;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in getting all subjects"
    );
  }
};

export const getSubjectById = async (id: string) => {
  try {
    const checkForIdExist = await prisma.subject.findUnique({
      where: { id },
    });
    if (!checkForIdExist) {
      throw new Error(`Subject with ID ${id} does not exist.`);
    }
    const subject = await prisma.subject.findUnique({
      where: { id },
    });
    return subject;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  Subject"
    );
  }
};

export const updateSubject = async (id: string, data: UpdateSubjectRequestDto) => {
  // const validate = BankSchema.parse(data);
  try {
    const validate = UpdateSubjectSchema.safeParse(data);

    if (!validate.success) {
      const errors = validate.error.issues.map(
        ({ message, path }) => `${path.join(".")}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    } else {
      const check = await prisma.subject.findUnique({ where: { id } });
      if (!check) {
        throw new HttpException(
          HttpStatus.NOT_FOUND,
          `Subject with ID ${id} does not exist`
        );
      } else {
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
      }
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in updating Subject"
    );
  }
};

export const deleteSubject = async (id: string) => {
  try {
    const checkForIdExist = await prisma.subject.findUnique({
      where: {
        id,
      },
    });
    if (!checkForIdExist) {
      throw new HttpException(
        HttpStatus.NOT_FOUND,
        `Subject with ID ${id} does not exist`
      );
    } else {
      const subject = await prisma.subject.delete({
        where: {
          id,
        },
      });
      return subject;
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in deleting Subject"
    );
  }
};
