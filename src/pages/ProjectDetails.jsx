import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import Button from "../components/common/Button/Button";
import Card from "../components/ui/Card/Card";
import Badge from "../components/ui/Badge/Badge";
import SectionContainer from "../components/common/SectionContainer/SectionContainer";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find((p) => p.id === parseInt(id));

    if (!project) {
        return (
            <SectionContainer className="project-details-not-found">
                <div className="project-details-error">
                    <h1>Project Not Found</h1>
                    <Button
                        variant="primary"
                        onClick={() => navigate("/")}
                        icon={FaArrowLeft}
                    >
                        Back to Home
                    </Button>
                </div>
            </SectionContainer>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    const handleExternalLink = (url) => {
        if (!url || url === "https://example.com" || url === "https://github.com") {
            return;
        }

        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <motion.div
            className="project-details-page"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <SectionContainer className="project-details-container">
                <motion.button
                    className="project-details-back-button"
                    onClick={() => navigate("/")}
                    whileHover={{ x: -5 }}
                >
                    <FaArrowLeft />
                    Back
                </motion.button>

                <motion.div className="project-details-header" variants={itemVariants}>
                    <h1 className="project-details-title">{project.name}</h1>
                    <p className="project-details-description">
                        {project.fullDescription}
                    </p>
                </motion.div>

                <motion.div className="project-details-image" variants={itemVariants}>
                    <Card variant="elevated" className="project-details-image-card">
                        <div className="project-details-image-placeholder">
                            {project.name} - Hero Image
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    className="project-details-content"
                    variants={containerVariants}
                >
                    <motion.div className="project-details-section" variants={itemVariants}>
                        <h2 className="project-details-section-title">Overview</h2>
                        <p className="project-details-section-content">
                            {project.fullDescription}
                        </p>
                    </motion.div>

                    <motion.div className="project-details-section" variants={itemVariants}>
                        <h2 className="project-details-section-title">Key Features</h2>
                        <ul className="project-details-features-list">
                            {project.keyFeatures.map((feature) => (
                                <li key={feature} className="project-details-feature-item">
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div className="project-details-section" variants={itemVariants}>
                        <h2 className="project-details-section-title">Technology Stack</h2>
                        <div className="project-details-tech-stack">
                            {project.techStack.map((tech) => (
                                <Badge key={tech} variant="primary" size="md">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div className="project-details-section" variants={itemVariants}>
                        <h2 className="project-details-section-title">Screenshots</h2>
                        <div className="project-details-screenshots-grid">
                            <Card variant="elevated" className="project-details-screenshot">
                                <div className="project-details-screenshot-placeholder">
                                    Screenshot 1
                                </div>
                            </Card>
                            <Card variant="elevated" className="project-details-screenshot">
                                <div className="project-details-screenshot-placeholder">
                                    Screenshot 2
                                </div>
                            </Card>
                            <Card variant="elevated" className="project-details-screenshot">
                                <div className="project-details-screenshot-placeholder">
                                    Screenshot 3
                                </div>
                            </Card>
                        </div>
                    </motion.div>

                    <motion.div className="project-details-section" variants={itemVariants}>
                        <h2 className="project-details-section-title">Learning Focus</h2>
                        <div className="project-details-results-grid">
                            <Card variant="bordered" className="project-details-result-item">
                                <h4 className="project-details-result-metric">MERN</h4>
                                <p className="project-details-result-description">Stack foundation</p>
                            </Card>
                            <Card variant="bordered" className="project-details-result-item">
                                <h4 className="project-details-result-metric">AI</h4>
                                <p className="project-details-result-description">Product integration</p>
                            </Card>
                            <Card variant="bordered" className="project-details-result-item">
                                <h4 className="project-details-result-metric">DSA</h4>
                                <p className="project-details-result-description">Problem solving</p>
                            </Card>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="project-details-actions"
                    variants={itemVariants}
                >
                    <Button
                        variant="primary"
                        size="lg"
                        icon={FaExternalLinkAlt}
                        iconPosition="right"
                        onClick={() => handleExternalLink(project.liveUrl)}
                    >
                        Visit Live Demo
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        icon={FaGithub}
                        iconPosition="right"
                        onClick={() => handleExternalLink(project.githubUrl)}
                    >
                        View Source Code
                    </Button>
                </motion.div>
            </SectionContainer>
        </motion.div>
    );
};

export default ProjectDetails;
