import { Request, Response, NextFunction } from "express";
import {
  addMaterial,
  getAllMaterial,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} from "../helpers/materialHelper";
import HttpException from "../utils/http-error";
import { HttpStatus } from "../utils/http-status";
import { ErrorResponse } from "../utils/types";
import cloudinary from "../utils/cloudinary";
import { Material } from "@prisma/client";
import { MaterialRequestDto,UpdateMaterialRequestDto } from "../validators/materialSchema";
// Add Material Controller
export const addMaterialController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const materialData: Material = req.body satisfies MaterialRequestDto;
    const docs = req.file ? req.file.path : undefined;
    const file = {
      fileUrl: "",
      fileKey: "",
      resourceType: "",
    };
    if (docs) {
      const uploaded = await cloudinary.uploader.upload(docs, {
        folder: "document/",
        resource_type: "auto",
      });
      if (uploaded) {
        file.fileUrl = uploaded.secure_url;
        file.fileKey = uploaded.public_id;
        file.resourceType = uploaded.resource_type;
      }else {
        throw new HttpException(HttpStatus.BAD_REQUEST, "No file uploaded");
      }
      const newMaterial = await addMaterial(materialData, file);
      res
        .status(HttpStatus.CREATED)
        .json({ message: "file added successfully", newMaterial });
    }
  } catch (error) {
    console.error("Error in addMaterialController:", error);
    const err = error as ErrorResponse;
    next(
      new HttpException(
        err.status || HttpStatus.INTERNAL_SERVER_ERROR,
        err.message
      )
    );
  }
};

// Get All Materials Controller
export const getAllMaterialsController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const materials = await getAllMaterial();
    return res.status(HttpStatus.OK).json(materials);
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

export const getMaterialByIdController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const material = await getMaterialById(id);
    if (!material) {
      throw new HttpException(HttpStatus.NOT_FOUND, "Material not found");
    }
    return res.status(HttpStatus.OK).json(material);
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

export const updateMaterialController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const materialData: Material = req.body satisfies UpdateMaterialRequestDto;
    const photo = req.file ? req.file.path : undefined;
    let file;

    // Upload new photo if provided
    if (photo) {
      const uploaded = await cloudinary.uploader.upload(photo, {
        folder: "document/",
        resource_type: "auto",
      });
      file = {
        fileUrl: uploaded.secure_url,
        fileKey: uploaded.public_id,
        resourceType : uploaded.resource_type,
      };
    }

    const updatedMaterial = await updateMaterial(id, materialData, file);
    res.status(HttpStatus.OK).json(updatedMaterial);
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


// Delete Material Controller
export const deleteMaterialController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await deleteMaterial(id);
    return res.status(HttpStatus.OK).json("successfully deleted"); // 204 No Content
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
