import prisma from "../utils/prisma";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";

import { Material } from "@prisma/client";
import { MaterialSchema,UpdateMaterialSchema } from "../validators/materialSchema";
import { ErrorResponse } from "../utils/types";
import cloudinary from "../utils/cloudinary";

export const addMaterial = async (
  materialData: Material,
  file: { fileUrl: string; fileKey: string ,resourceType: string}
) => {
  try {
    const validateMaterial = MaterialSchema.safeParse(materialData);
    if (!validateMaterial.success) {
      const errors = validateMaterial.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    const document = await prisma.material.findFirst({
      where: { title: materialData.title, tutorId: materialData.tutorId },
    });
    if (document) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "file already Exists"
      );
    }
    const upload = await prisma.material.create({
      data: { ...materialData, fileKey: file.fileKey, fileUrl: file.fileUrl, resourceType: file.resourceType,},
    });
    return upload as Material;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error adding  material"
    );
  }
};

export const getAllMaterial = async () => {
  try {
    const document = await prisma.material.findMany();
    return document as Material[];
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  materials"
    );
  }
};

export const getMaterialById = async (id: string) => {
  try {
    const material = await prisma.material.findUnique({ where: { id } });
    return material as Material;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error retrieving  material"
    );
  }
};

export const deleteMaterial = async (id: string) => {
  try {
    const material =await getMaterialById(id);
    if (!material) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "file does not Exists"
      );
    }
    await prisma.material.delete({ where: { id } });
    await cloudinary.uploader.destroy((await material).fileKey, {
      resource_type: material.resourceType,
    });
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error deleting  material"
    );
  }
};

export const updateMaterial = async (id:string,
  materialData:Partial <Material>,
  file?: { fileUrl: string; fileKey: string ,resourceType:string}
) => {
  try {
    const validateMaterial = UpdateMaterialSchema.safeParse(materialData);
    if (!validateMaterial.success) {
      const errors = validateMaterial.error.issues.map(
        ({ message, path }) => `${path}: ${message}`
      );
      throw new HttpException(HttpStatus.BAD_REQUEST, errors.join(". "));
    }
    // Fetch the existing material by its ID
    const existingMaterial = await getMaterialById(id);

    // If material does not exist, throw an error
    if (!existingMaterial) {
      throw new HttpException(
        HttpStatus.UNPROCESSABLE_ENTITY,
        "Material does not exist"
      );
    }

    // If a new file is being provided, delete the existing file from Cloudinary
    if (file && file.fileKey) {
      if (existingMaterial.fileKey) {
        // Delete the existing file from Cloudinary
        await cloudinary.uploader.destroy(existingMaterial.fileKey);
      }
    }

    // Update the material with either new values or keep the existing ones if the new ones are null/undefined
    const updatedMaterial = await prisma.material.update({
      where: { id },
      data: {

        title: materialData.title ?? existingMaterial.title, // Keep existing title if null/undefined
        description: materialData.description ?? existingMaterial.description, // Keep existing description if null/undefined
        fileKey: file?.fileKey ?? existingMaterial.fileKey, // Update fileKey if new file provided, else keep existing
        fileUrl: file?.fileUrl ?? existingMaterial.fileUrl, // Update fileUrl if new file provided, else keep existing
        resourceType: file?.resourceType?? existingMaterial.resourceType, // Update resourceType if new file provided, else keep existing
      },
    });

    return updatedMaterial;
  } catch (error) {
    const err = error as ErrorResponse;
    throw new HttpException(
      err.status || HttpStatus.INTERNAL_SERVER_ERROR,
      err.message || "Error updating material"
    );
  }
};
