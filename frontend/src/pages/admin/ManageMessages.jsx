import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../assets/ManageMessages.css"

const ManageMessages = () => {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState("");

    // FETCH ALL MESSAGES
    const fetchMessages = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/contact");

            setMessages(response.data.contacts || []);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to fetch messages"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    // DELETE MESSAGE
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this message?"
        );

        if (!confirmDelete) return;

        try {
            setDeleting(id);

            await api.delete(`/contact/${id}`);

            setMessages((prev) =>
                prev.filter((message) => message._id !== id)
            );

            if (selectedMessage?._id === id) {
                setSelectedMessage(null);
            }

            alert("Message deleted successfully");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Failed to delete message"
            );
        } finally {
            setDeleting("");
        }
    };

    // FORMAT DATE
    const formatDate = (date) => {
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    if (loading) {
        return (
            <div className="messages-container">
                <p className="messages-status">
                    Loading messages...
                </p>
            </div>
        );
    }

    return (
        <div className="messages-container">

            <div className="messages-header">
                <div>
                    <h2>Messages</h2>
                    <p>Manage your contact inquiries</p>
                </div>

                <button
                    className="messages-refresh-btn"
                    onClick={fetchMessages}
                >
                    Refresh
                </button>
            </div>

            <div className="messages-stats">
                <div className="message-stat-card">
                    <h3>{messages.length}</h3>
                    <p>Total Inquiries</p>
                </div>
            </div>

            {error && (
                <div className="messages-error">
                    {error}
                    <button onClick={fetchMessages}>
                        Retry
                    </button>
                </div>
            )}

            {!error && messages.length === 0 && (
                <div className="messages-empty">
                    <h3>No Messages Yet</h3>
                    <p>
                        Contact inquiries submitted through your
                        portfolio will appear here.
                    </p>
                </div>
            )}

            {messages.length > 0 && (
                <div className="messages-table-wrapper">

                    <table className="messages-table">

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Company</th>
                                <th>Job Role</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {messages.map((message) => (
                                <tr key={message._id}>

                                    <td>
                                        <div className="message-name">
                                            {message.name}
                                        </div>
                                        <small>{message.email}</small>
                                    </td>

                                    <td>{message.companyName}</td>

                                    <td>{message.jobRole}</td>

                                    <td>
                                        {formatDate(message.createdAt)}
                                    </td>

                                    <td>
                                        <div className="message-actions">

                                            <button
                                                className="view-message-btn"
                                                onClick={() =>
                                                    setSelectedMessage(message)
                                                }
                                            >
                                                View
                                            </button>

                                            <button
                                                className="delete-message-btn"
                                                disabled={
                                                    deleting === message._id
                                                }
                                                onClick={() =>
                                                    handleDelete(message._id)
                                                }
                                            >
                                                {deleting === message._id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

            {/* MESSAGE DETAILS MODAL */}
            {selectedMessage && (
                <div
                    className="message-modal-overlay"
                    onClick={() => setSelectedMessage(null)}
                >
                    <div
                        className="message-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="message-modal-header">
                            <h2>Inquiry Details</h2>

                            <button
                                onClick={() => setSelectedMessage(null)}
                            >
                                ✕
                            </button>
                        </div>

                        <div className="message-details">

                            <div>
                                <label>Name</label>
                                <p>{selectedMessage.name}</p>
                            </div>

                            <div>
                                <label>Email</label>
                                <p>
                                    <a href={`mailto:${selectedMessage.email}`}>
                                        {selectedMessage.email}
                                    </a>
                                </p>
                            </div>

                            <div>
                                <label>Company</label>
                                <p>{selectedMessage.companyName}</p>
                            </div>

                            <div>
                                <label>Job Role</label>
                                <p>{selectedMessage.jobRole}</p>
                            </div>

                            <div>
                                <label>Subject</label>
                                <p>{selectedMessage.subject}</p>
                            </div>

                            <div>
                                <label>Received On</label>
                                <p>
                                    {formatDate(selectedMessage.createdAt)}
                                </p>
                            </div>

                            <div className="message-content">
                                <label>Message</label>
                                <p>{selectedMessage.message}</p>
                            </div>

                        </div>

                        <div className="message-modal-footer">

                            <button
                                className="delete-message-btn"
                                disabled={deleting === selectedMessage._id}
                                onClick={() =>
                                    handleDelete(selectedMessage._id)
                                }
                            >
                                {deleting === selectedMessage._id
                                    ? "Deleting..."
                                    : "Delete Inquiry"}
                            </button>

                            <button
                                className="view-message-btn"
                                onClick={() => setSelectedMessage(null)}
                            >
                                Close
                            </button>

                        </div>

                    </div>
                </div>
            )}

        </div>
    );
};

export default ManageMessages;
