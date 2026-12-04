import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({

    category : {
        type : String,
        required : true,
        unique : true,
        trim : true,
    },
    skills : {
        type : [{
            type : String,
            trim : true
        }],
        required : true,
        default : []
    }
});

const SkillDB = mongoose.model("Skills",skillSchema);

export default SkillDB;