import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import prisma from "../utils/prisma";
import { ErrorResponse } from "../utils/types";
import {
  GradeRequestDto,
  GradeSchema,
  UpdateGradeRequestDto,
  UpdateGradeSchema,
} from "../validators/gradeSchema";
import { getStudentScoreForQuestionSet } from "./studentsAnswerHelper";

export const makeGrade = async (data: GradeRequestDto) => {
  try {
    // Validate the request data
    const validate = GradeSchema.safeParse(data);

    if (!validate.success) {
      const errors = validate.error.issues.map(
        ({ message, path }) => `${path.join(".")}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    } else {
      // Check if the grade already exists by name
      const check = await prisma.grade.findFirst({
        where: {
          name: data.name,
        },
      });

      if (check) {
        throw new HttpException(
          HttpStatus.UNPROCESSABLE_ENTITY,
          "Grade already exists"
        );
      } else {
        // Ensure subjectId is passed along with the data
        if (!data.subjectId) {
          throw new HttpException(
            HttpStatus.BAD_REQUEST,
            "SubjectId is required to create a grade"
          );
        }

        // Create the new grade with the provided subjectId
        const grade = await prisma.grade.create({
          data: {
            name: data.name,
            description: data.description,
            subject: {
              connect: { id: data.subjectId }, // Connect existing subject by its id
            },
          },
        });

        return grade;
      }
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error occurred while creating grade"
    );
  }
};

export const getGrades = async () => {
  try {
    const grades = await prisma.grade.findMany({
      include: {
        student: true,
        subject: true,
      },
    });

    return grades;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in getting all grades"
    );
  }
};

export const getGradeById = async (id: string) => {
  try {
    const checkForIdExist = await prisma.grade.findUnique({
      where: { id },
      include: {
        subject: true,
        student: true,
      },
    });
    if (!checkForIdExist) {
      throw new Error(`Grade with ID ${id} does not exist.`);
    }
    const grade = await prisma.grade.findUnique({
      where: { id },
    });
    return grade;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  Grade"
    );
  }
};

export const updateGrade = async (id: string, data: UpdateGradeRequestDto) => {
  // const validate = BankSchema.parse(data);
  try {
    const validate = UpdateGradeSchema.safeParse(data);

    if (!validate.success) {
      const errors = validate.error.issues.map(
        ({ message, path }) => `${path.join(".")}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    } else {
      const check = await prisma.grade.findUnique({ where: { id } });
      if (!check) {
        throw new HttpException(
          HttpStatus.NOT_FOUND,
          `Grade with ID ${id} does not exist`
        );
      } else {
        const grade = await prisma.grade.update({
          where: {
            id: id,
          },
          data: {
            name: data.name,
            description: data.description,
          },
        });
        return grade;
      }
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in updating Grade"
    );
  }
};

export const deleteGrade = async (id: string) => {
  try {
    const checkForIdExist = await prisma.grade.findUnique({
      where: {
        id,
      },
    });
    if (!checkForIdExist) {
      throw new HttpException(
        HttpStatus.NOT_FOUND,
        `Grade with ID ${id} does not exist`
      );
    } else {
      const grade = await prisma.grade.delete({
        where: {
          id,
        },
      });
      return grade;
    }
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error in deleting Grade"
    );
  }
};

  export const assignGradetoStudentSubject = async (
    studentId: string,
    questionSetId: string,
    subjectId: string
  ) => {
    try {
      const getScore = await getStudentScoreForQuestionSet(
        studentId,
        questionSetId
      );
      if (!getScore) {
        throw new HttpException(
          HttpStatus.NOT_FOUND,
          "Student or question not found"
        );
      } else {
        const Score = getScore.score;
        if (Score >= 80 && Score <= 100) {
          //assign grade to subject and student based on student score
          const grade = await prisma.grade.create({
            data: {
              name: "A",
              description: "Excellent",
              subject: {
                connect: {
                  id: subjectId,
                },
              },
              student: {
                connect: {
                  id: studentId,
                },
              },
            },
          });
          return grade.name;
        } else if (Score >= 70 && Score <= 79) {
          const grade = await prisma.grade.create({
            data: {
              name: "B",
              description: "Good",
              subject: {
                connect: {
                  id: subjectId,
                },
              },
              student: {
                connect: {
                  id: studentId,
                },
              },
            },
          });
          return grade.name;
        } else if (Score >= 60 && Score <= 69) {
          const grade = await prisma.grade.create({
            data: {
              name: "C",
              description: "Satisfactory",
              subject: {
                connect: {
                  id: subjectId,
                },
              },
              student: {
                connect: {
                  id: studentId,
                },
              },
            },
          });
          return grade.name;
        } else if (Score >= 50 && Score <= 59) {
          const grade = await prisma.grade.create({
            data: {
              name: "D",
              description: "Below Average",
              subject: {
                connect: {
                  id: subjectId,
                },
              },
              student: {
                connect: {
                  id: studentId,
                },
              },
            },
          });
          return grade.name;
        } else if (Score < 50) {
          const grade = await prisma.grade.create({
            data: {
              name: "F",
              description: "Failed",
              subject: {
                connect: {
                  id: subjectId,
                },
              },
              student: {
                connect: {
                  id: studentId,
                },
              },
            },
          });
          return grade.name;
        } else {
          throw new HttpException(
            HttpStatus.INTERNAL_SERVER_ERROR,
            "Invalid score"
          );
        }
      }
    } catch (error) {
      const err = error as ErrorResponse;
      throw new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message || "Error in assigning grade"
      );
    }
  };


  