import ResumeDB from "../models/resume.model.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs/promises";


// UPLOAD OR REPLACE RESUME
export const uploadResume = async (req, res) => {

    let uploadedPublicId;
    let saved = false;

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

        const existingResume = await ResumeDB.findOne();

        // UPLOAD NEW PDF TO CLOUDINARY
        const result = await cloudinary.uploader.upload(
            req.file.path,
            {
                resource_type: "raw",
                folder: "hamid-portfolio/resume",
                use_filename: true,
                unique_filename: true
            }
        );

        uploadedPublicId = result.public_id;

        const resumeData = {
            fileName: req.file.originalname,
            fileUrl: result.secure_url,
            publicId: result.public_id,
            uploadedAt: new Date()
        };

        let resume;

        if (existingResume) {

            // REPLACE EXISTING RESUME
            const oldPublicId = existingResume.publicId;

            Object.assign(existingResume, resumeData);

            resume = await existingResume.save();

            saved = true;

            // DELETE OLD CLOUDINARY PDF
            try {

                await cloudinary.uploader.destroy(
                    oldPublicId,
                    { resource_type: "raw" }
                );

            } catch (deleteError) {

                console.error(
                    "Old resume deletion failed:",
                    deleteError.message
                );

            }

            return res.status(200).json({
                success: true,
                message: "Resume replaced successfully",
                resume
            });

        } else {

            // CREATE FIRST RESUME
            resume = await ResumeDB.create(resumeData);

            saved = true;

            return res.status(201).json({
                success: true,
                message: "Resume uploaded successfully",
                resume
            });

        }

    } catch (error) {

        // DELETE NEW CLOUDINARY FILE IF DATABASE SAVE FAILED
        if (uploadedPublicId && !saved) {

            try {

                await cloudinary.uploader.destroy(
                    uploadedPublicId,
                    { resource_type: "raw" }
                );

            } catch (deleteError) {

                console.error(
                    "New resume cleanup failed:",
                    deleteError.message
                );

            }

        }

        return res.status(500).json({
            success: false,
            message: "Failed to upload resume",
            error: error.message
        });

    } finally {

        // REMOVE TEMPORARY LOCAL FILE
        if (req.file?.path) {

            try {
                await fs.unlink(req.file.path);
            } catch (fileError) {
                console.error(
                    "Temporary file cleanup failed:",
                    fileError.message
                );
            }

        }

    }

};

// GET RESUME (VIEW IN BROWSER)
export const getResume = async (req, res) => {

    try {

        const resume = await ResumeDB.findOne();

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        return res.status(200).json({
            success: true,
            resume
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to fetch resume",
            error: error.message
        });

    }

};

// VIEW RESUME IN BROWSER
export const viewResume = async (req, res) => {

    try {

        const resume = await ResumeDB.findOne();

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        return res.redirect(resume.fileUrl);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to view resume",
            error: error.message
        });

    }

};


// DOWNLOAD RESUME
export const downloadResume = async (req, res) => {

    try {

        const resume = await ResumeDB.findOne();

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        const downloadUrl = cloudinary.url(
            resume.publicId,
            {
                resource_type: "raw",
                flags: "attachment",
                secure: true
            }
        );

        return res.redirect(downloadUrl);

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to download resume",
            error: error.message
        });

    }

};


// DELETE RESUME
export const deleteResume = async (req, res) => {

    try {

        const resume = await ResumeDB.findOne();

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        // DELETE FROM CLOUDINARY
        const result = await cloudinary.uploader.destroy(
            resume.publicId,
            { resource_type: "raw" }
        );

        if (result.result !== "ok" && result.result !== "not found") {
            return res.status(500).json({
                success: false,
                message: "Failed to delete resume from Cloudinary"
            });
        }

        // DELETE FROM MONGODB
        await ResumeDB.findByIdAndDelete(resume._id);

        return res.status(200).json({
            success: true,
            message: "Resume deleted successfully"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Failed to delete resume",
            error: error.message
        });

    }

};
