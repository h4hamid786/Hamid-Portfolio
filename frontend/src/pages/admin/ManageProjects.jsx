import { useEffect, useState } from "react";
import API from "../../api/axios";

const initialForm = {
    projectName: "",
    description: "",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
    youtubeUrl: ""
};

const ManageProjects = () => {

    const [projects, setProjects] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchProjects = async () => {
        try {
            const response = await API.get("/projects");
            setProjects(response.data.projects);
        } catch (error) {
            setError("Failed to fetch projects");
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // CREATE OR UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setError("");
            setMessage("");

            if (editingId) {
                await API.put(`/projects/${editingId}`, form);
                setMessage("Project updated successfully");
            } else {
                await API.post("/projects", form);
                setMessage("Project created successfully");
            }

            setForm(initialForm);
            setEditingId(null);

            fetchProjects();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Project operation failed"
            );
        }
    };

    // EDIT
    const handleEdit = (project) => {

        setEditingId(project._id);

        setForm({
            projectName: project.projectName || "",
            description: project.description || "",
            technologies: project.technologies || "",
            githubUrl: project.githubUrl || "",
            liveUrl: project.liveUrl || "",
            youtubeUrl: project.youtubeUrl || ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // DELETE
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            await API.delete(`/projects/${id}`);

            setMessage("Project deleted successfully");
            fetchProjects();

        } catch (error) {
            setError(error.response?.data?.message || "Failed to delete project");
        }
    };

    const handleCancel = () => {
        setForm(initialForm);
        setEditingId(null);
    };

    return (
        <div className="manage-page">

            <h1>Manage Projects</h1>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="management-form">

                <h3>{editingId ? "Update Project" : "Add New Project"}</h3>

                <input
                    name="projectName"
                    value={form.projectName}
                    onChange={handleChange}
                    placeholder="Project Name"
                    required
                />

                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Project Description"
                    required
                />

                <input
                    name="technologies"
                    value={form.technologies}
                    onChange={handleChange}
                    placeholder="Technologies (React, Node.js, MongoDB)"
                    required
                />

                <input
                    name="githubUrl"
                    value={form.githubUrl}
                    onChange={handleChange}
                    placeholder="GitHub URL"
                />

                <input
                    name="liveUrl"
                    value={form.liveUrl}
                    onChange={handleChange}
                    placeholder="Live Demo URL"
                />

                <input
                    name="youtubeUrl"
                    value={form.youtubeUrl}
                    onChange={handleChange}
                    placeholder="YouTube Demo URL"
                />

                <button type="submit">
                    {editingId ? "Update Project" : "Add Project"}
                </button>

                {editingId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <div className="management-list">

                {projects.map((project) => (

                    <div className="management-card" key={project._id}>

                        <h3>{project.projectName}</h3>

                        <p>{project.description}</p>

                        <p>
                            <strong>Technologies:</strong> {project.technologies}
                        </p>

                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                        )}

                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer">
                                Live Demo
                            </a>
                        )}

                        {project.youtubeUrl && (
                            <a href={project.youtubeUrl} target="_blank" rel="noreferrer">
                                YouTube
                            </a>
                        )}

                        <div className="card-actions">

                            <button
                                type="button"
                                onClick={() => handleEdit(project)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDelete(project._id)}
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default ManageProjects;
