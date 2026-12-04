import { useState } from "react";
import { useForm } from "react-hook-form";
import API from "../../api/axios";

const Contact = () => {

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting }
    } = useForm();

    const onSubmit = async (data) => {

        try {

            setError("");
            setMessage("");

            const response = await API.post("/contact", data);

            setMessage(response.data.message);

            reset();

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to submit your inquiry"
            );
        }
    };

    return (
        <div className="contact-page">

            <section className="contact-container">

                <p className="section-tag">GET IN TOUCH</p>

                <h1>Let's Work Together</h1>

                <p>
                    Have a project, opportunity, or question?
                    Feel free to contact me.
                </p>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="contact-form"
                >

                    {message && (
                        <p className="success-message">{message}</p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <label>Full Name</label>

                    <input
                        placeholder="Enter your name"
                        {...register("name", {
                            required: "Name is required",
                            maxLength: {
                                value: 100,
                                message: "Maximum 100 characters"
                            }
                        })}
                    />

                    {errors.name && <small>{errors.name.message}</small>}

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        {...register("email", {
                            required: "Email is required",
                            maxLength: {
                                value: 254,
                                message: "Maximum 254 characters"
                            }
                        })}
                    />

                    {errors.email && <small>{errors.email.message}</small>}

                    <label>Company Name</label>

                    <input
                        placeholder="Enter company name"
                        {...register("companyName", {
                            required: "Company name is required",
                            maxLength: 150
                        })}
                    />

                    {errors.companyName && (
                        <small>{errors.companyName.message}</small>
                    )}

                    <label>Job Role</label>

                    <input
                        placeholder="e.g. Full Stack Developer"
                        {...register("jobRole", {
                            required: "Job role is required",
                            maxLength: 150
                        })}
                    />

                    {errors.jobRole && (
                        <small>{errors.jobRole.message}</small>
                    )}

                    <label>Subject</label>

                    <input
                        placeholder="Enter subject"
                        {...register("subject", {
                            required: "Subject is required",
                            maxLength: 200
                        })}
                    />

                    {errors.subject && (
                        <small>{errors.subject.message}</small>
                    )}

                    <label>Message</label>

                    <textarea
                        rows="6"
                        placeholder="Write your message..."
                        {...register("message", {
                            required: "Message is required",
                            maxLength: {
                                value: 5000,
                                message: "Maximum 5000 characters"
                            }
                        })}
                    />

                    {errors.message && (
                        <small>{errors.message.message}</small>
                    )}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Sending..." : "Send Message"}
                    </button>

                </form>

            </section>

        </div>
    );
};

export default Contact;
