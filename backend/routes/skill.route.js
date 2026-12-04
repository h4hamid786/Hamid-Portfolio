import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { 
    getSkills, 
    addSkills, 
    updateSkill, 
    deleteCategory, 
    deleteSkill 
} from "../controllers/skill.controller.js";

const skillRoutes = express.Router();

skillRoutes.get("/",getSkills);
skillRoutes.post("/add",authMiddleware,addSkills);
skillRoutes.put("/update/:category",authMiddleware,updateSkill);
skillRoutes.delete("/:category",authMiddleware,deleteCategory);
skillRoutes.delete("/:category/skills",authMiddleware,deleteSkill);


export default skillRoutes;
