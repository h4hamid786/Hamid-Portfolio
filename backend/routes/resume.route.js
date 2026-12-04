import express from "express";

import {
    uploadResume,
    getResume,
    viewResume,
    downloadResume,
    deleteResume
} from "../controllers/resume.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import resumeUpload from "../middleware/multer.middleware.js";

const resumeRouter = express.Router();


// UPLOAD OR REPLACE RESUME (ADMIN)
resumeRouter.post(
    "/upload",
    authMiddleware,
    resumeUpload.single("resume"),
    uploadResume
);


// GET RESUME DETAILS (PUBLIC)
resumeRouter.get("/", getResume);


// VIEW RESUME IN BROWSER (PUBLIC)
resumeRouter.get("/view", viewResume);


// DOWNLOAD RESUME (PUBLIC)
resumeRouter.get("/download", downloadResume);


// DELETE RESUME (ADMIN)
resumeRouter.delete("/", authMiddleware, deleteResume);


export default resumeRouter;