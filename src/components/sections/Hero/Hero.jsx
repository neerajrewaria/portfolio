import { motion, useReducedMotion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import Button from "../../common/Button/Button";
import SocialLinks from "../../common/SocialLinks/SocialLinks";
import Glow from "../../ui/Glow/Glow";
import { FaArrowDown } from "react-icons/fa";
import profileImage from "../../../assets/images/WhatsApp Image 2026-08-26 at 4.15.24 PM.jpeg";
import "./Hero.css";

const TYPE_SEQUENCE = [
    "Web Development",
    2000,
    "React Projects",
    2000,
    "Problem Solving",
    2000,
    "Creative Learning",
    2000
];

const Hero = () => {
    const prefersReducedMotion = useReducedMotion();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: prefersReducedMotion ? 0 : 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
        visible: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.8 } }
    };

    const scrollToSection = (sectionId = "about") => {
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        }
    };

    return (
        <motion.section
            className="hero"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="hero-container">
                <motion.div className="hero-content" variants={containerVariants}>
                    <motion.div className="hero-greeting" variants={itemVariants}>
                        <span className="hero-greeting-dot" aria-hidden="true" />
                        <span className="hero-greeting-text">Welcome to my portfolio</span>
                    </motion.div>

                    <motion.h1 className="hero-title" variants={itemVariants}>
                        <span className="hero-title-main">I'm a MERN Stack Developer</span>
                        <span className="hero-title-highlight">
                            focused on{" "}
                            {prefersReducedMotion ? (
                                <span>{TYPE_SEQUENCE[0]}</span>
                            ) : (
                                <TypeAnimation
                                    sequence={TYPE_SEQUENCE}
                                    repeat={Infinity}
                                    cursor={true}
                                />
                            )}
                        </span>
                    </motion.h1>

                    <motion.p className="hero-description" variants={itemVariants}>
                        I am learning and building practical projects in web development, user interfaces, and
                        modern frontend technologies. I enjoy turning ideas into real, useful digital experiences
                        while growing my technical skills every day.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        variants={itemVariants}
                    >
                        <Button variant="primary" size="lg" onClick={() => scrollToSection("projects")}>
                            View My Work
                        </Button>
                        <Button variant="outline" size="lg" onClick={() => scrollToSection("contact")}>
                            Get In Touch
                        </Button>
                    </motion.div>

                    <motion.div
                        className="hero-socials"
                        variants={itemVariants}
                    >
                        <SocialLinks direction="horizontal" size="md" />
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    variants={itemVariants}
                >
                    <Glow intensity="lg" color="cyan" animated={!prefersReducedMotion}>
                        <div className="hero-visual-content">
                            <img
                                className="hero-profile-image"
                                src={profileImage}
                                alt="Neeraj"
                            />
                        </div>
                    </Glow>
                </motion.div>
            </div>

            <motion.button
                type="button"
                className="hero-scroll-button"
                onClick={() => scrollToSection("about")}
                aria-label="Scroll to About section"
                animate={prefersReducedMotion ? {} : { y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: prefersReducedMotion ? 0 : Infinity }}
            >
                <FaArrowDown className="hero-scroll-icon" aria-hidden="true" />
            </motion.button>
        </motion.section>
    );
};

export default Hero;