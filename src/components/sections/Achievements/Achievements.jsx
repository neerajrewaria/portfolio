import { motion, useReducedMotion } from "framer-motion";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Card from "../../ui/Card/Card";
import "./Achievements.css";

const Achievements = () => {
    const shouldReduceMotion = useReducedMotion();

    const achievements = [
        {
            id: 1,
            title: "MERN Stack Builder",
            description: "Developed full-stack web applications using React, Node.js, Express.js, and MongoDB.",
            icon: "💻"
        },
        {
            id: 2,
            title: "AI Integration",
            description: "Built AI-powered features using Google Gemini API and productivity-focused workflows.",
            icon: "🤖"
        },
        {
            id: 3,
            title: "System Learning",
            description: "Strengthening backend understanding, architecture fundamentals, and scalable design thinking.",
            icon: "🧠"
        },
        {
            id: 4,
            title: "DSA Growth",
            description: "Continuously improving problem-solving and algorithmic thinking through structured practice.",
            icon: "📈"
        },
        {
            id: 5,
            title: "Learning Mindset",
            description: "Focused on honest growth, iteration, and building real-world engineering skills every day.",
            icon: "🌱"
        },
        {
            id: 6,
            title: "Portfolio Progress",
            description: "Building a strong developer portfolio based on real projects, practical learning, and continuous improvement.",
            icon: "🚀"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.12
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
        visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0.01 : 0.5 } }
    };

    return (
        <SectionContainer id="achievements" className="achievements-section">
            <SectionHeading
                subtitle="Milestones & Growth"
                title="Growth & Milestones"
                description="A practical record of the skills, projects, and engineering habits I am building over time."
            />

            <motion.div
                className="achievements-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                {achievements.map((achievement) => (
                    <motion.div
                        key={achievement.id}
                        className="achievement-item"
                        variants={itemVariants}
                    >
                        <Card variant="elevated" className="achievement-card" hoverEffect={false}>
                            <div className="achievement-icon">{achievement.icon}</div>
                            <h3 className="achievement-title">{achievement.title}</h3>
                            <p className="achievement-description">
                                {achievement.description}
                            </p>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            <motion.div
                className="achievements-stats"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                <Card variant="bordered" className="achievements-stats-card">
                    <div className="achievements-stats-grid">
                        <motion.div
                            className="achievements-stat"
                            variants={itemVariants}
                        >
                            <h4 className="achievements-stat-value">2</h4>
                            <p className="achievements-stat-label">Major Projects</p>
                        </motion.div>
                        <motion.div
                            className="achievements-stat"
                            variants={itemVariants}
                        >
                            <h4 className="achievements-stat-value">MERN</h4>
                            <p className="achievements-stat-label">Core Stack</p>
                        </motion.div>
                        <motion.div
                            className="achievements-stat"
                            variants={itemVariants}
                        >
                            <h4 className="achievements-stat-value">AI</h4>
                            <p className="achievements-stat-label">Integration</p>
                        </motion.div>
                        <motion.div
                            className="achievements-stat"
                            variants={itemVariants}
                        >
                            <h4 className="achievements-stat-value">∞</h4>
                            <p className="achievements-stat-label">Learning</p>
                        </motion.div>
                    </div>
                </Card>
            </motion.div>
        </SectionContainer>
    );
};

export default Achievements;
