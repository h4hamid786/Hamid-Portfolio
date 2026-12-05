import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import adminRouter from "./routes/admin.route.js";
import skillRoutes from "./routes/skill.route.js";
import projectRouter from "./routes/project.route.js";
import resumeRouter from "./routes/resume.route.js";
import contactRouter from "./routes/contact.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hamid Portfolio Backend Working Properly"
    });
});

app.use("/api/admin",adminRouter);
app.use("/api/skills",skillRoutes);
app.use("/api/projects",projectRouter);
app.use("/api/resume",resumeRouter);
app.use("/api/contact",contactRouter);


const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running at ${PORT}`);
        });

    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

startServer();