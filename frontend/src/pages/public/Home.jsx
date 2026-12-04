import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";
import profilepic from  "./images/Profile Pic.jpeg";

const Home = () => {

    const [skills, setSkills] = useState([]);
    const [projects, setProjects] = useState([]);
    const [resume, setResume] = useState(null);

    useEffect(() => {

        const fetchPortfolio = async () => {

            const [skillResponse, projectResponse, resumeResponse] =
                await Promise.allSettled([
                    API.get("/skills"),
                    API.get("/projects"),
                    API.get("/resume")
                ]);

            if (skillResponse.status === "fulfilled") {
                setSkills(skillResponse.value.data.skills || []);
            }

            if (projectResponse.status === "fulfilled") {
                setProjects(projectResponse.value.data.projects || []);
            }

            if (resumeResponse.status === "fulfilled") {
                setResume(resumeResponse.value.data.resume || null);
            }

            if (skillResponse.status === "rejected") {
                console.error("Skills loading failed:", skillResponse.reason);
            }

            if (projectResponse.status === "rejected") {
                console.error("Projects loading failed:", projectResponse.reason);
            }

            if (resumeResponse.status === "rejected") {
                console.error("Resume loading failed:", resumeResponse.reason);
            }
        };

        fetchPortfolio();

    }, []);

    const scrollToSection = (sectionId) => {

        document.getElementById(sectionId)?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    };

    const resumeViewUrl = `${import.meta.env.VITE_API_URL}/resume/view`;

    return (

        <div className="home-page">

            {/* Hero Section */}
            <section className="hero" id="home">

                <div className="hero-content">

                    <p className="hero-tag">
                        FULL STACK WEB DEVELOPER | MCA GRADUATE
                    </p>

                    <h1>
                        Hi, I'm <span>Md Hamid Raza</span>
                    </h1>

                    <h2>Turning Ideas Into Web Applications</h2>

                    <p className="hero-description">
                        I'm a passionate Full Stack Developer specializing
                        in the MERN stack. I build responsive web applications,
                        develop RESTful APIs, and create practical solutions
                        to real-world problems.

                        I believe in continuous learning, writing clean code,
                        and turning ideas into meaningful digital experiences.
                    </p>

                    <div className="hero-buttons">

                        <button
                            className="primary-button"
                            onClick={() => scrollToSection("projects")}
                        >
                            View My Work
                        </button>

                        <Link
                            to="/contact"
                            className="secondary-button"
                        >
                            Contact Me
                        </Link>

                        {resume?.fileUrl && (
                            <a
                                href={resumeViewUrl}
                                className="secondary-button"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Resume
                            </a>
                        )}

                    </div>

                </div>

                <div className="hero-image">

                    <div className="profile-placeholder">
                        <img src={profilepic} alt="HAMID" />
                    </div>

                </div>

            </section>


            {/* About Section */}
            <section className="about-section" id="about">

                <p className="section-tag">
                    ABOUT ME
                </p>

                <h2>
                    Passionate About Building Meaningful Digital Solutions
                </h2>

                <p>
                    I'm Md Hamid Raza, an MCA graduate and Full Stack
                    Web Developer passionate about building modern,
                    responsive, and user-friendly web applications.

                    My primary expertise lies in the MERN stack, where
                    I work with React.js, Node.js, Express.js, and MongoDB
                    to develop complete web solutions. I have hands-on
                    experience with RESTful APIs, authentication,
                    database management, and third-party integrations.

                    I enjoy transforming ideas into functional applications,
                    exploring new technologies, and continuously improving
                    my problem-solving and development skills.

                    I'm currently looking for opportunities where I can
                    contribute my technical skills, learn from experienced
                    developers, and grow as a software professional.
                </p>

            </section>


            {/* Skills Section */}
            <section className="skills-section" id="skills">

                <p className="section-tag">
                    MY TECHNICAL EXPERTISE
                </p>

                <h2>Technologies I Work With</h2>

                <p>
                    From designing interactive user interfaces to developing
                    backend systems and managing databases, I enjoy working
                    across the full stack of web development.
                </p>

                <div className="public-skills">

                    {skills.length > 0 ? (

                        skills.map((item) => (

                            <div
                                className="public-skill-card"
                                key={item._id}
                            >

                                <h3>{item.category}</h3>

                                <div className="skill-tags">

                                    {item.skills?.map((skill, index) => (

                                        <span key={`${skill}-${index}`}>
                                            {skill}
                                        </span>

                                    ))}

                                </div>

                            </div>

                        ))

                    ) : (

                        <p>Skills will be updated soon.</p>

                    )}

                </div>

            </section>


            {/* Projects Section */}
            <section className="projects-section" id="projects">

                <p className="section-tag">
                    MY PORTFOLIO
                </p>

                <h2>Projects I've Built</h2>

                <p>
                    Explore my practical projects, technical implementations,
                    and solutions built using modern web technologies.
                    Each project represents an opportunity to learn,
                    experiment, and improve my development skills.
                </p>

                <div className="public-projects">

                    {projects.length > 0 ? (

                        projects.map((project) => (

                            <div
                                className="public-project-card"
                                key={project._id}
                            >

                                <h3>{project.projectName}</h3>

                                <p>{project.description}</p>

                                <p>
                                    <strong>Technologies:</strong>{" "}
                                    {project.technologies}
                                </p>

                                <div className="project-links">

                                    {project.githubUrl && (

                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            GitHub
                                        </a>

                                    )}

                                    {project.liveUrl && (

                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Live Demo
                                        </a>

                                    )}

                                    {project.youtubeUrl && (

                                        <a
                                            href={project.youtubeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Watch Demo
                                        </a>

                                    )}

                                </div>

                            </div>

                        ))

                    ) : (

                        <p>Projects will be updated soon.</p>

                    )}

                </div>

            </section>


            {/* Contact Section */}
            <section className="contact-section" id="contact">

                <p className="section-tag">
                    LET'S CONNECT
                </p>

                <h2>Have an Opportunity? Let's Talk!</h2>

                <p>
                    I'm actively looking for opportunities in Full Stack
                    Development and Software Engineering.

                    If you're a recruiter, developer, or someone with
                    an interesting project, I'd love to connect and
                    discuss how I can contribute.
                </p>

                <Link
                    to="/contact"
                    className="primary-button"
                >
                    Get In Touch
                </Link>

            </section>

        </div>

    );

};

export default Home;
