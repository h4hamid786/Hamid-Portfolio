import multer from "multer";
import path from "path";

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {

        const uniqueName = `resume-${Date.now()}${path.extname(file.originalname)}`;

        cb(null, uniqueName);

    }

});


const fileFilter = (req, file, cb) => {

    const extension = path.extname(file.originalname).toLowerCase();

    if (file.mimetype === "application/pdf" && extension === ".pdf") {
        cb(null, true);
    } else {
        cb(new Error("Only PDF files are allowed"));
    }

};


const resumeUpload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});

export default resumeUpload;
