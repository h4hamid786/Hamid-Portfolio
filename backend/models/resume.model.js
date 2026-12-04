import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({

    fileName: {
        type: String,
        required: true,
        trim: true
    },

    fileUrl: {
        type: String,
        required: true
    },

    publicId: {
        type: String,
        required: true
    },

    uploadedAt: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

const ResumeDB = mongoose.model("Resume", resumeSchema);

export default ResumeDB;
