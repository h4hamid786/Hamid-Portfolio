import { useForm } from "react-hook-form";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const { login } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm();

    const onSubmit = async (data) => {

        try {
            setError("");

            await login(data.email, data.password);

            navigate("/admin/dashboard", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        }
    };

    return (
        <div className="login-page">

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="login-form"
            >

                <h1>Admin Login</h1>

                <p>Sign in to manage your portfolio.</p>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    {...register("email", {
                        required: "Email is required"
                    })}
                />

                {errors.email && (
                    <small>{errors.email.message}</small>
                )}

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    {...register("password", {
                        required: "Password is required"
                    })}
                />

                {errors.password && (
                    <small>{errors.password.message}</small>
                )}

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Signing In..." : "Login"}
                </button>

            </form>

        </div>
    );
};

export default Login;
