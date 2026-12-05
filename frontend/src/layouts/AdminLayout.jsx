import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {

    const { admin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/admin/login", { replace: true });
    };

    return (
        <div className="admin-layout">

            <aside className="sidebar">

                <h2>Hamid<span>.</span></h2>

                <p className="sidebar-label">ADMIN PANEL</p>

                <nav className="sidebar-nav">

                    <NavLink to="/admin/dashboard">
                        Dashboard
                    </NavLink>

                    <NavLink to="/admin/skills">
                        Manage Skills
                    </NavLink>

                    <NavLink to="/admin/projects">
                        Manage Projects
                    </NavLink>

                    <NavLink to="/admin/resume">
                        Manage Resume
                    </NavLink>

                    <NavLink to="/admin/messages">
                        Messages
                    </NavLink>

                </nav>

                <div className="sidebar-bottom">

                    <p>{admin?.name}</p>

                    <button onClick={handleLogout}>
                        Logout
                    </button>

                    <NavLink to="/">
                        View Portfolio
                    </NavLink>

                </div>

            </aside>

            <div className="admin-content">

                <header className="admin-header">

                    <h3>Admin Dashboard</h3>

                    <span>{admin?.email}</span>

                </header>

                <section className="admin-page">
                    <Outlet />
                </section>

            </div>

        </div>
    );
};

export default AdminLayout;