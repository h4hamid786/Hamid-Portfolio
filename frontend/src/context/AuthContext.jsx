import {
    createContext,
    useContext,
    useState
} from "react";

import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [admin, setAdmin] = useState(() => {
        const savedAdmin = localStorage.getItem("admin");

        try {
            return savedAdmin ? JSON.parse(savedAdmin) : null;
        } catch {
            localStorage.removeItem("admin");
            return null;
        }
    });

    const [token, setToken] = useState(
        () => localStorage.getItem("token") || null
    );

    // ADMIN LOGIN
    const login = async (email, password) => {

        const response = await API.post("/admin/login", {
            email,
            password
        });

        const { token, admin } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("admin", JSON.stringify(admin));

        setToken(token);
        setAdmin(admin);

        return response.data;
    };

    // ADMIN LOGOUT
    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("admin");

        setToken(null);
        setAdmin(null);
    };

    const isAuthenticated = Boolean(token && admin);

    return (
        <AuthContext.Provider
            value={{
                admin,
                token,
                isAuthenticated,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
