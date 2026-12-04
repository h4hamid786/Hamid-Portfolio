import { Link } from "react-router-dom";

const Footer = () => {

    return (

        <footer className="footer">

            <p>
                © {new Date().getFullYear()} Hamid Raza.
                All Rights Reserved.
            </p>

            <div className="footer-links">

                <a
                    href="https://github.com/h4hamid786"
                    target="_blank"
                    rel="noreferrer"
                >
                    GitHub
                </a>

                <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn
                </a>

                <Link to="/admin/login">
                    Admin
                </Link>

            </div>

        </footer>

    );

};

export default Footer;
