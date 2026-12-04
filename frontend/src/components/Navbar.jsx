import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Navbar = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const handleNavigation = (sectionId) => {

        if (location.pathname !== "/") {

            navigate("/", {
                state: { scrollTo: sectionId }
            });

            return;
        }

        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    };

    useEffect(() => {

        if (location.pathname === "/" && location.state?.scrollTo) {

            const sectionId = location.state.scrollTo;

            const timer = setTimeout(() => {

                document.getElementById(sectionId)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                navigate(location.pathname, {
                    replace: true,
                    state: null
                });

            }, 100);

            return () => clearTimeout(timer);

        }

    }, [location, navigate]);

    return (

        <nav className="navbar">

            <Link to="/" className="logo">
                Md Hamid Raza<span>.</span>
            </Link>

            <div className="nav-links">

                <button onClick={() => handleNavigation("home")}>
                    Home
                </button>

                <button onClick={() => handleNavigation("about")}>
                    About
                </button>

                <button onClick={() => handleNavigation("skills")}>
                    Skills
                </button>

                <button onClick={() => handleNavigation("projects")}>
                    Projects
                </button>

                <Link to="/contact">
                    Contact
                </Link>

            </div>

            <div className="navbar-social">

                <a
                    href="https://github.com/h4hamid786"
                    target="_blank"
                    rel="noreferrer"
                >
                    GitHub
                </a>

                <a
                    href="https://www.linkedin.com/in/mdhamidrazasde/"
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn
                </a>

            </div>

            <Link to="/contact" className="nav-button">
                Let's Talk
            </Link>

        </nav>

    );

};

export default Navbar;
