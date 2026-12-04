import { useEffect, useState } from "react";
import API from "../../api/axios";

const ManageSkills = () => {

    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");
    const [skill, setSkill] = useState("");
    const [editSkills, setEditSkills] = useState({});
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchSkills = async () => {
        try {
            const response = await API.get("/skills");
            setCategories(response.data.skills);
        } catch (error) {
            setError("Failed to fetch skills");
        }
    };

    useEffect(() => {
        fetchSkills();
    }, []);

    // ADD SKILL
    const handleAddSkill = async (e) => {
        e.preventDefault();

        try {
            setError("");
            setMessage("");

            await API.post("/skills/add", {
                category,
                skill
            });

            setCategory("");
            setSkill("");

            setMessage("Skill added successfully");
            fetchSkills();

        } catch (error) {
            setError(error.response?.data?.message || "Failed to add skill");
        }
    };

    // UPDATE SKILLS
    const handleUpdate = async (categoryName) => {
        try {
            const skills = (editSkills[categoryName] || "")
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);

            await API.put(
                `/skills/update/${encodeURIComponent(categoryName)}`,
                { skills }
            );

            setMessage("Skills updated successfully");
            fetchSkills();

        } catch (error) {
            setError(error.response?.data?.message || "Failed to update skills");
        }
    };

    // DELETE CATEGORY
    const handleDeleteCategory = async (categoryName) => {

        if (!window.confirm(`Delete ${categoryName} category?`)) return;

        try {
            await API.delete(
                `/skills/${encodeURIComponent(categoryName)}`
            );

            setMessage("Category deleted successfully");
            fetchSkills();

        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete category");
        }
    };

    // DELETE INDIVIDUAL SKILL
    const handleDeleteSkill = async (categoryName, skillName) => {

        try {
            await API.delete(
                `/skills/${encodeURIComponent(categoryName)}/skills`,
                {
                    data: { skill: skillName }
                }
            );

            setMessage("Skill deleted successfully");
            fetchSkills();

        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete skill");
        }
    };

    return (
        <div className="manage-page">

            <h1>Manage Skills</h1>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleAddSkill} className="management-form">

                <h3>Add Skill</h3>

                <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Category (e.g. Frontend)"
                    required
                />

                <input
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    placeholder="Skill (e.g. React)"
                    required
                />

                <button type="submit">Add Skill</button>

            </form>

            <div className="management-list">

                {categories.map((item) => (

                    <div className="management-card" key={item._id}>

                        <div className="card-heading">
                            <h3>{item.category}</h3>

                            <button
                                type="button"
                                onClick={() => handleDeleteCategory(item.category)}
                            >
                                Delete Category
                            </button>
                        </div>

                        <div className="skill-list">

                            {item.skills.map((skillName, index) => (

                                <div key={`${skillName}-${index}`}>

                                    <span>{skillName}</span>

                                    <button
                                        type="button"
                                        onClick={() => handleDeleteSkill(
                                            item.category,
                                            skillName
                                        )}
                                    >
                                        Delete
                                    </button>

                                </div>

                            ))}

                        </div>

                        <label>Update skills (comma separated)</label>

                        <input
                            value={
                                editSkills[item.category] ??
                                item.skills.join(", ")
                            }
                            onChange={(e) => setEditSkills({
                                ...editSkills,
                                [item.category]: e.target.value
                            })}
                        />

                        <button
                            type="button"
                            onClick={() => handleUpdate(item.category)}
                        >
                            Update Skills
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ManageSkills;
