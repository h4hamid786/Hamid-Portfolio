import bcrypt from "bcryptjs";
import Admin from "./models/admin.model.js"
import connectDB from "./config/db.js"
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if(!name || !email || !password) {
            throw new Error("Please provide ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD through .env file");
        }

        const emailExist = await Admin.findOne({email});
        if(emailExist){
            console.log("Admin already exists");
            return;
        
        }

        const hashedPassword = await bcrypt.hash(password,12);

        const admin = await Admin.create({
            name,
            email,
            password : hashedPassword
        });

        console.log("Admin created successfully");
        console.log("Admin Email : ",admin.email);


    } catch (error) {
        console.log("Admin Creation failed ",error.message);
    } finally {
        await mongoose.connection.close();
    }
}

createAdmin();


