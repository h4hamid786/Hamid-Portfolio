import ProjectDB from "../models/project.model.js";


// CREATE PROJECT
export const createProject = async (req, res) => {

    try {

        const {
            projectName,
            description,
            technologies,
            githubUrl,
            liveUrl,
            youtubeUrl
        } = req.body;

        const project = await ProjectDB.create({
            projectName,
            description,
            technologies,
            githubUrl,
            liveUrl,
            youtubeUrl
        });

        return res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to create project",
            error: error.message
        });

    }
};


// GET ALL PROJECTS
export const getAllProjects = async (req, res) => {

    try {

        const projects = await ProjectDB.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            totalProjects: projects.length,
            projects
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to fetch projects",
            error: error.message
        });

    }
};


// GET SINGLE PROJECT
export const getSingleProject = async (req, res) => {

    try {

        const { id } = req.params;

        const project = await ProjectDB.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            project
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch project",
            error: error.message
        });

    }
};


// UPDATE PROJECT
export const updateProject = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            projectName,
            description,
            technologies,
            githubUrl,
            liveUrl,
            youtubeUrl
        } = req.body;

        const project = await ProjectDB.findByIdAndUpdate(
            id,
            {
                projectName,
                description,
                technologies,
                githubUrl,
                liveUrl,
                youtubeUrl
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update project",
            error: error.message
        });

    }
};


// DELETE PROJECT
export const deleteProject = async (req, res) => {

    try {

        const { id } = req.params;

        const project = await ProjectDB.findByIdAndDelete(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid project ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to delete project",
            error: error.message
        });

    }
};
