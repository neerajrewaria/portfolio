import { motion, useReducedMotion } from "framer-motion";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Card from "../../ui/Card/Card";
import Badge from "../../ui/Badge/Badge";
import { experience } from "../../../data/experience";
import "./Experience.css";

const Experience = () => {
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
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
        visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0.01 : 0.6 } }
    };

    return (
        <SectionContainer id="experience" className="experience-section">
            <SectionHeading
                subtitle="My Learning & Growth"
                title="Experience"
                description="A professional view of the education and self-directed development behind my MERN stack journey."
            />

            <motion.div
                className="experience-list"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {experience.map((job, index) => (
                    <motion.div
                        key={job.id}
                        className="experience-item"
                        variants={itemVariants}
                    >
                        <Card variant="elevated" className="experience-card" hoverEffect={false}>
                            <div className="experience-marker" aria-hidden="true">
                                <span>{String(index + 1).padStart(2, "0")}</span>
                            </div>
                            <div className="experience-header">
                                <div className="experience-title-group">
                                    <h3 className="experience-position">{job.position}</h3>
                                    <p className="experience-company">{job.company}</p>
                                </div>
                                <div className="experience-period">
                                    <span className="experience-date" aria-label={`Dates: ${job.startDate} to ${job.endDate}`}>
                                        {job.startDate} - {job.endDate}
                                    </span>
                                </div>
                            </div>

                            <p className="experience-description">{job.description}</p>

                            <div className="experience-achievements">
                                <h4 className="experience-achievements-title">What I built and learned</h4>
                                <ul className="experience-achievements-list">
                                    {job.keyAchievements.map((achievement) => (
                                        <li key={achievement} className="experience-achievement-item">
                                            {achievement}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="experience-technologies">
                                <h4 className="experience-tech-title">Tools and technologies</h4>
                                <div className="experience-tech-badges">
                                    {job.technologies.map((tech) => (
                                        <Badge key={tech} variant="secondary" size="sm">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </SectionContainer>
    );
};

export default Experience;
