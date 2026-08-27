import { motion, useReducedMotion } from "framer-motion";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Card from "../../ui/Card/Card";
import { skills } from "../../../data/skills";
import "./Skills.css";

const CORE_SKILLS = ["React.js", "Node.js", "Express.js", "MongoDB", "Redux Toolkit", "Google Gemini API"];

const Skills = () => {
    const shouldReduceMotion = useReducedMotion();

    const categoryContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.12
            }
        }
    };

    const categoryItemVariants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: shouldReduceMotion ? 0.01 : 0.5 }
        }
    };

    const skillItemVariants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: shouldReduceMotion ? 0.01 : 0.35 }
        }
    };

    return (
        <SectionContainer id="skills" className="skills-section">
            <SectionHeading
                subtitle="Technical Toolkit"
                title="Skills & Technologies"
                description="The tools I use to build full-stack applications and the engineering areas I am actively developing."
            />

            <motion.div
                className="skills-matrix"
                variants={categoryContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                <motion.div className="skills-core" variants={categoryItemVariants}>
                    <div className="skills-core-heading">
                        <span className="skills-kicker">Core stack</span>
                        <span className="skills-core-line" aria-hidden="true" />
                    </div>
                    <div className="skills-core-list" aria-label="Core technologies">
                        {CORE_SKILLS.map((skill) => (
                            <span className="skills-core-item" key={skill}>{skill}</span>
                        ))}
                    </div>
                </motion.div>

                {skills.map((skillCategory) => {
                    const isLearningFocus = skillCategory.category === "Learning Focus";

                    return (
                        <motion.article
                            key={skillCategory.id}
                            className={`skills-category${isLearningFocus ? " skills-category--learning" : ""}`}
                            variants={categoryItemVariants}
                        >
                            <Card variant="bordered" hoverEffect={false} className="skills-category-card">
                                <h3 className="skills-category-title">
                                    {skillCategory.category}
                                </h3>

                                <motion.ul
                                    className="skills-list"
                                >
                                    {skillCategory.technologies.map((tech) => (
                                        <motion.li
                                            key={tech.name}
                                            className="skill-item"
                                            variants={skillItemVariants}
                                        >
                                            <div className="skill-item-top">
                                                <h4 className="skill-name">{tech.name}</h4>
                                                <span className={`skill-chip skill-chip--${tech.experience.toLowerCase()}`}>
                                                    {tech.experience}
                                                </span>
                                            </div>
                                        </motion.li>
                                    ))}
                                </motion.ul>
                            </Card>
                        </motion.article>
                    );
                })}
            </motion.div>
        </SectionContainer>
    );
};

export default Skills;
