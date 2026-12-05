import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";

import Home from "../pages/public/Home";
import Contact from "../pages/public/Contact";

import Login from "../pages/admin/Login";
import Dashboard from "../pages/admin/Dashboard";
import ManageSkills from "../pages/admin/ManageSkills";
import ManageProjects from "../pages/admin/ManageProjects";
import ManageResume from "../pages/admin/ManageResume";
import ManageMessages from "../pages/admin/ManageMessages";

import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {

    return (

        <Routes>

            {/* PUBLIC ROUTES */}

            <Route path="/" element={<PublicLayout />}>

                <Route index element={<Home />} />

                <Route path="contact" element={<Contact />} />

            </Route>

            {/* ADMIN LOGIN */}

            <Route element={<PublicRoute />}>

                <Route
                    path="/admin/login"
                    element={<Login />}
                />

            </Route>

            {/* PROTECTED ADMIN ROUTES */}

            <Route element={<ProtectedRoute />}>

                <Route path="/admin" element={<AdminLayout />}>

                    <Route
                        path="dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="skills"
                        element={<ManageSkills />}
                    />

                    <Route
                        path="projects"
                        element={<ManageProjects />}
                    />

                    <Route
                        path="resume"
                        element={<ManageResume />}
                    />

                    <Route path="messages"
                        element={<ManageMessages />}
                    />

                </Route>

            </Route>

        </Routes>

    );
};

export default AppRoutes;
