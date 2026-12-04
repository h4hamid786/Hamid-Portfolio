import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({

    projectName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    technologies: {
        type: String,
        required: true,
        trim: true
    },

    githubUrl: {
        type: String,
        trim: true,
        default: ""
    },

    liveUrl: {
        type: String,
        trim: true,
        default: ""
    },

    youtubeUrl: {
        type: String,
        trim: true,
        default: ""
    }

}, { timestamps: true });

const ProjectDB = mongoose.model("Project", projectSchema);

export default ProjectDB;
