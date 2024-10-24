// routes/materialRoute.ts

import { Router } from "express";
import * as materials from "../controllers/materialController";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
import { validatePayload } from "../middleware/validate-payload";
import upload from "../utils/multer";//Multer middleware for file uploads

const materialRoute = Router();

// Create Material - Only tutors can create
materialRoute.post(
  "/add",
  authenticateJWT,
  authorizeRole(['tutor']),
  upload.single('file'), // 'file' is the name of the form field
  validatePayload("Material"),
  materials.addMaterialController
);

// Get All Materials - Tutors and Students can view
materialRoute.get(
  "/",
  authenticateJWT,
  authorizeRole(['tutor', 'student']),
  materials.getAllMaterialsController
);

// Get Material By ID - Tutors and Students can view
materialRoute.get(
  "/:id",
  authenticateJWT,
  authorizeRole(['tutor', 'student']),
  materials.getMaterialByIdController
);

// Update Material - Only tutors can update
materialRoute.put(
  "/update/:id",
  authenticateJWT,
  authorizeRole(['tutor']),
  upload.single('file'), // 'file' is the name of the form field
  validatePayload("Material"),
  materials.updateMaterialController
);

// Delete Material - Only tutors can delete
materialRoute.delete(
  "/delete/:id",
  authenticateJWT,
  authorizeRole(['tutor']),
  materials.deleteMaterialController
);

export default materialRoute;
