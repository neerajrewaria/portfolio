import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Badge from "../../ui/Badge/Badge";
import Button from "../../common/Button/Button";
import { projects } from "../../../data/projects";
import { FaGithub, FaExternalLinkAlt, FaBook } from "react-icons/fa";
import "./Projects.css";

const MAX_VISIBLE_TECH = 6;
const MAX_VISIBLE_FEATURES = 3;

/**
 * Returns true only for links a user could actually visit.
 * Blocks empty values, "#", and obvious placeholder domains.
 */
const isUsableLink = (url) => {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (trimmed === "" || trimmed === "#") return false;
    if (/example\.com/i.test(trimmed)) return false;
    if (/^https?:\/\/(www\.)?github\.com\/?$/i.test(trimmed)) return false;
    return true;
};

const ProjectVisual = ({ project }) => {
    const [imageFailed, setImageFailed] = useState(false);
    const canShowImage = Boolean(project.image) && !imageFailed;

    return (
        <div className="project-visual" role="img" aria-label={`${project.name} preview graphic`}>
            {canShowImage ? (
                <img
                    src={project.image}
                    alt={`${project.name} screenshot`}
                    className="project-visual-image"
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                />
            ) : (
                <div className="project-visual-fallback" aria-hidden="true">
                    <span className="project-visual-name">{project.name}</span>
                    <div className="project-visual-shapes">
                        <span className="project-visual-block project-visual-block-a" />
                        <span className="project-visual-block project-visual-block-b" />
                        <span className="project-visual-block project-visual-block-c" />
                        <span className="project-visual-line project-visual-line-a" />
                        <span className="project-visual-line project-visual-line-b" />
                    </div>
                    <div className="project-visual-tags">
                        {project.techStack.slice(0, 3).map((tech) => (
                            <span key={tech} className="project-visual-tag">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const ProjectCard = ({ project, index, itemVariants, onNavigateToCaseStudy }) => {
    const githubUsable = isUsableLink(project.githubUrl);
    const liveUsable = isUsableLink(project.liveUrl);
    const projectNumber = String(index + 1).padStart(2, "0");

    const openExternalLink = (url) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <motion.article
            className="project-card-wrapper"
            variants={itemVariants}
            aria-labelledby={`project-title-${project.id}`}
        >
            <div className="project-card">
                <ProjectVisual project={project} />

                <div className="project-card-content">
                    <div className="project-card-meta">
                        <span className="project-card-category">Selected project</span>
                        <span className="project-card-number" aria-hidden="true">{projectNumber}</span>
                    </div>

                    <h3 id={`project-title-${project.id}`} className="project-card-title">
                        {project.name}
                    </h3>

                    <p className="project-card-description">{project.shortDescription}</p>

                    <div className="project-card-detail">
                        <span className="project-card-detail-label">What it solves</span>
                        <ul className="project-card-features" aria-label={`${project.name} key features`}>
                            {project.keyFeatures.slice(0, MAX_VISIBLE_FEATURES).map((feature) => (
                                <li key={feature} className="project-card-feature-item">
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="project-card-tech-area">
                        <span className="project-card-detail-label">Built with</span>
                        <div className="project-card-tech-stack" aria-label={`${project.name} technologies used`}>
                            {project.techStack.slice(0, MAX_VISIBLE_TECH).map((tech) => (
                                <Badge key={tech} variant="secondary" size="sm">
                                    {tech}
                                </Badge>
                            ))}
                            {project.techStack.length > MAX_VISIBLE_TECH && (
                                <Badge variant="secondary" size="sm">
                                    +{project.techStack.length - MAX_VISIBLE_TECH}
                                </Badge>
                            )}
                        </div>
                    </div>

                    <div className="project-card-actions">
                        <Button
                            variant="primary"
                            size="sm"
                            icon={FaExternalLinkAlt}
                            iconPosition="right"
                            disabled={!liveUsable}
                            onClick={liveUsable ? () => openExternalLink(project.liveUrl) : undefined}
                            aria-label={
                                liveUsable
                                    ? `View live demo of ${project.name}`
                                    : `Live demo for ${project.name} coming soon`
                            }
                        >
                            {liveUsable ? "Live Demo" : "Coming Soon"}
                        </Button>

                        <Button
                            variant="outline"
                            size="sm"
                            icon={FaGithub}
                            iconPosition="right"
                            disabled={!githubUsable}
                            onClick={githubUsable ? () => openExternalLink(project.githubUrl) : undefined}
                            aria-label={
                                githubUsable
                                    ? `View source code of ${project.name} on GitHub`
                                    : `GitHub link for ${project.name} coming soon`
                            }
                        >
                            {githubUsable ? "GitHub" : "Coming Soon"}
                        </Button>

                        <Button
                            variant="ghost"
                            size="sm"
                            icon={FaBook}
                            iconPosition="right"
                            onClick={() => onNavigateToCaseStudy(project.caseStudyUrl)}
                            aria-label={`Read the case study for ${project.name}`}
                        >
                            Case Study
                        </Button>
                    </div>
                </div>
            </div>
        </motion.article>
    );
};

const Projects = () => {
    const navigate = useNavigate();
    const shouldReduceMotion = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 28 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: shouldReduceMotion ? 0.01 : 0.6 }
        }
    };

    const handleNavigateToCaseStudy = (caseStudyUrl) => {
        navigate(caseStudyUrl || "/");
    };

    return (
        <SectionContainer id="projects" className="projects-section">
            <SectionHeading
                subtitle="Selected Work"
                title="Projects I've Built"
                description="A selection of full-stack products designed around real workflows, thoughtful interactions, and reliable engineering."
            />

            <motion.div
                className="projects-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                        itemVariants={itemVariants}
                        onNavigateToCaseStudy={handleNavigateToCaseStudy}
                    />
                ))}
            </motion.div>
        </SectionContainer>
    );
};

export default Projects;
