import express from "express";

import {
    createProject,
    getAllProjects,
    getSingleProject,
    updateProject,
    deleteProject
} from "../controllers/project.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const projectRouter = express.Router();


// CREATE PROJECT (ADMIN)
projectRouter.post("/", authMiddleware, createProject);


// GET ALL PROJECTS (PUBLIC)
projectRouter.get("/", getAllProjects);


// GET SINGLE PROJECT (PUBLIC)
projectRouter.get("/:id", getSingleProject);


// UPDATE PROJECT (ADMIN)
projectRouter.put("/:id", authMiddleware, updateProject);


// DELETE PROJECT (ADMIN)
projectRouter.delete("/:id", authMiddleware, deleteProject);


export default projectRouter;
