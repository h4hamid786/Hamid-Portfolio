import SkillDB from "../models/skill.model.js";

const getSkills = async (req, res) => {
    try {
        const skills = await SkillDB.find().sort({ category: 1 });

        res.status(200).json({
            success: true,
            message: "skills fetched successfully",
            skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const addSkills = async (req, res) => {
    try {
        const { category, skill } = req.body;

        if (!category || !skill) {
            return res.status(400).json({
                success: false,
                message: "Please provide category and skills"
            });
        }

        const skills = await SkillDB.findOneAndUpdate(
            { category },
            {
                $addToSet: { skills: skill }
            },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Skill added successfully",
            skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const updateSkill = async (req, res) => {
    try {
        const {category} = req.params;
        const {skills} = req.body;

        if (!category || !Array.isArray(skills)) {
            return res.status(400).json({
                success: false,
                message: "Please provide category and valid skills array"
            });
        }

        const updatedSkill = await SkillDB.findOneAndUpdate(
            {category : category},
            {
                $set : {skills}
            },
            {
                new : true,
                runValidators : true
            }
        );

        if(!updatedSkill){
            return res.status(404).json({
                success : false,
                message : "Category not found"
            });
        }

        res.status(200).json({
            success : true,
            message : "Skills updated successfully",
            updatedSkill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const deleteCategory = async (req, res) => {
    try {
        const { category } = req.params;

        if (!category) {
            return res.status(400).json({
                success: false,
                message: "Please provide category"
            });
        }

        const deletedCategory = await SkillDB.findOneAndDelete({
            category: category
        });

        if (!deletedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Category deleted successfully",
            deletedCategory
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteSkill = async (req, res) => {
    try {
        const { category } = req.params;
        const { skill } = req.body;

        if (!category || !skill) {
            return res.status(400).json({
                success: false,
                message: "Please provide category and skill"
            });
        }

        const updatedCategory = await SkillDB.findOneAndUpdate(
            {
                category: category,
                skills: skill
            },
            {
                $pull: {
                    skills: skill
                }
            },
            {
                new: true
            }
        );

        if (!updatedCategory) {
            return res.status(404).json({
                success: false,
                message: "Category or skill not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Skill deleted successfully",
            skills: updatedCategory
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export { getSkills, addSkills, updateSkill, deleteCategory, deleteSkill }