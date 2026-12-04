import { useEffect, useState } from "react";
import API from "../../api/axios";

const ManageResume = () => {

    const [resume, setResume] = useState(null);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchResume = async () => {

        try {
            const response = await API.get("/resume");
            setResume(response.data.resume);
            setError("");

        } catch (error) {

            if (error.response?.status === 404) {
                setResume(null);
            } else {
                setError("Failed to fetch resume");
            }
        }
    };

    useEffect(() => {
        fetchResume();
    }, []);

    // UPLOAD OR REPLACE
    const handleUpload = async (e) => {

        e.preventDefault();

        if (!file) {
            setError("Please select a PDF file");
            return;
        }

        if (file.type !== "application/pdf" ||
            !file.name.toLowerCase().endsWith(".pdf")) {
            setError("Only PDF files are allowed");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Maximum file size is 5 MB");
            return;
        }

        try {

            setLoading(true);
            setError("");
            setMessage("");

            const formData = new FormData();
            formData.append("resume", file);

            const response = await API.post(
                "/resume/upload",
                formData
            );

            setMessage(response.data.message);
            setFile(null);

            e.target.reset();

            await fetchResume();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Resume upload failed"
            );

        } finally {
            setLoading(false);
        }
    };

    // DELETE
    const handleDelete = async () => {

        if (!window.confirm("Are you sure you want to delete your resume?")) {
            return;
        }

        try {

            setError("");
            setMessage("");

            const response = await API.delete("/resume");

            setMessage(response.data.message);
            setResume(null);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to delete resume"
            );
        }
    };

    return (
        <div className="manage-page">

            <h1>Manage Resume</h1>

            {message && <p className="success-message">{message}</p>}
            {error && <p className="error-message">{error}</p>}

            <div className="management-form">

                <h3>{resume ? "Replace Resume" : "Upload Resume"}</h3>

                <form onSubmit={handleUpload}>

                    <input
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={(e) => setFile(e.target.files[0] || null)}
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Uploading..."
                            : resume
                                ? "Replace Resume"
                                : "Upload Resume"}
                    </button>

                </form>

            </div>

            {resume && (

                <div className="management-card">

                    <h3>Current Resume</h3>

                    <p>{resume.fileName}</p>

                    <p>
                        Uploaded: {new Date(resume.uploadedAt).toLocaleString()}
                    </p>

                    <div className="card-actions">
                        <a
                            href={resume.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View Resume
                        </a>

                        <a href={`${import.meta.env.VITE_API_URL}/resume/download`}>
                            Download Resume
                        </a>

                        <button
                            type="button"
                            onClick={handleDelete}
                        >
                            Delete Resume
                        </button>

                    </div>

                </div>

            )}

            {!resume && (
                <p>No resume has been uploaded yet.</p>
            )}

        </div>
    );
};

export default ManageResume;
