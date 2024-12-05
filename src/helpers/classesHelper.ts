import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import {
  classesSchema,
  UpdateclassesSchema,
} from "../validators/classesSchema";
import { Classes } from "@prisma/client";
import { ErrorResponse } from "../utils/types";
export const addClass = async (classData: Classes) => {
  try {
    const validateClass = classesSchema.safeParse(classData);
    if (!validateClass.success) {
      const errors = validateClass.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    const findClass = await prisma.classes.findFirst({
      where: { name: classData.name }, // Assuming name is unique
    });
    if (findClass) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "Class Already Exists"
      );
    }

    const newClass = await prisma.classes.create({ data: { ...classData } });
    return newClass as Classes;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error Adding  Class"
    );
  }
};

export const getAllClass = async () => {
  try {
    const Allclass = await prisma.classes.findMany({include:{QuestionSet:true}});
    return Allclass as Classes[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  Classes"
    );
  }
};

export const getClassbyId = async (classId: string) => {
  try {
    const findClass = await prisma.classes.findUnique({
      where: { id: classId },
    });
    if (!findClass) {
      throw new Error(`Class with ID ${classId} does not exist.`);
    }
    const singleClass = await prisma.classes.findUnique({
      where: { id: classId },include:{QuestionSet:true}
    });
    return singleClass as Classes;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  Class"
    );
  }
};

export const updateClass = async (
  classId: string,
  classData: Partial<Classes>
) => {
  try {
    const validateClass = UpdateclassesSchema.safeParse(classData);
    if (!validateClass.success) {
      const errors = validateClass.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }

    const findClass = await prisma.classes.findUnique({
      where: { id: classId },
    });
    if (!findClass) {
      throw new Error(`Class with ID ${classId} does not exist.`);
    }
    const updatedClass = await prisma.classes.update({
      where: { id: classId },
      data: { ...classData },
    });
    return updatedClass as Classes;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error updating  Class"
    );
  }
};

export const deleteClass = async (classId: string) => {
  try {
    const findClass = await prisma.classes.findUnique({
      where: { id: classId },
    });
    if (!findClass) {
      throw new Error(`Class with ID ${classId} does not exist.`);
    }
    await prisma.classes.delete({ where: { id: classId } });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error deleting  Class"
    );
  }
};
