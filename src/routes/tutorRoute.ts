import {
  getAllTutors,
  signUpTutor,
  getTutorById,
  tutorLogIn,
  updateTutor,
  deleteTutor,
  requestResetPassword,
  resetPassword,
  verifyTutorOtp,
  getTutorProfile,
  logout
} from "../controllers/tutorController";
import upload from "../utils/multer";
import { validatePayload } from "./../middleware/validate-payload";
import { authenticateJWT, authorizeRole } from "../utils/jsonwebtoken";
import { Router } from "express";

const tutorRouter = Router();
tutorRouter.post("/save", upload.single("photo"), signUpTutor);
tutorRouter.get("/", getAllTutors);
tutorRouter.get("/:id", getTutorById);
tutorRouter.put(
  "/update/:id",
  upload.single("photo"),
  authenticateJWT,
  authorizeRole(["tutor"]),
  updateTutor
);
tutorRouter.delete(
  "/delete/:id",
  authenticateJWT,
  authorizeRole(["tutor"]),
  deleteTutor
);
tutorRouter.post("/login", tutorLogIn);
tutorRouter.post("/request-reset-password", requestResetPassword);
tutorRouter.post("reset-password/:id/:token", resetPassword);
tutorRouter.post("/verify/:id", verifyTutorOtp);
tutorRouter.get("/profile",getTutorProfile)
tutorRouter.post("/logout",logout);
export default tutorRouter;
