import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Button from "../../common/Button/Button";
import { FaLayerGroup, FaRobot, FaCode, FaSyncAlt, FaArrowRight } from "react-icons/fa";
import profileImage from "../../../assets/images/WhatsApp Image 2026-08-26 at 4.15.24 PM.jpeg";
import "./About.css";

const HIGHLIGHTS = [
    { icon: FaLayerGroup, label: "MERN Stack" },
    { icon: FaRobot, label: "AI Integrations" },
    { icon: FaCode, label: "Full-Stack Projects" },
    { icon: FaSyncAlt, label: "Continuous Learning" }
];

const useRevealStyle = (scrollProgress, prefersReducedMotion, start, end) => {
    const opacity = useTransform(scrollProgress, [start, end], [0, 1]);
    const y = useTransform(scrollProgress, [start, end], [24, 0]);

    return {
        opacity: prefersReducedMotion ? 1 : opacity,
        y: prefersReducedMotion ? 0 : y
    };
};

const About = () => {
    const prefersReducedMotion = useReducedMotion();
    const aboutTrackRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: aboutTrackRef,
        offset: ["start start", "end end"]
    });

    const imageOpacity = useTransform(scrollYProgress, [0.08, 0.24], [0, 1]);
    const imageScale = useTransform(scrollYProgress, [0.08, 0.24], [0.96, 1]);
    const imageRevealStyle = {
        opacity: prefersReducedMotion ? 1 : imageOpacity,
        scale: prefersReducedMotion ? 1 : imageScale
    };

    const paragraphOneRevealStyle = useRevealStyle(scrollYProgress, prefersReducedMotion, 0.22, 0.34);
    const paragraphTwoRevealStyle = useRevealStyle(scrollYProgress, prefersReducedMotion, 0.34, 0.46);
    const paragraphThreeRevealStyle = useRevealStyle(scrollYProgress, prefersReducedMotion, 0.46, 0.58);
    const highlightsRevealStyle = useRevealStyle(scrollYProgress, prefersReducedMotion, 0.6, 0.74);
    const actionRevealStyle = useRevealStyle(scrollYProgress, prefersReducedMotion, 0.76, 0.9);

    const handleConnectClick = () => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });
        }
    };

    return (
        <SectionContainer id="about" className="about-section">
            <div className="about-scroll-track" ref={aboutTrackRef}>
                <div className="about-sticky-stage">
                    <motion.div
                        className="about-progress-rail"
                        aria-hidden="true"
                        style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
                    />
                    <SectionHeading
                        subtitle="Get to know me"
                        title="About Me"
                        description="Practical MERN Stack Developer blending an ECE foundation with full-stack and AI-powered development."
                    />

                    <div className="about-content">
                        <motion.div
                            className="about-image-wrapper"
                            style={imageRevealStyle}
                        >
                            <div className="about-image-frame">
                                <img
                                    className="about-profile-image"
                                    src={profileImage}
                                    alt="Neeraj, MERN Stack Developer"
                                    loading="lazy"
                                />
                            </div>
                        </motion.div>

                        <div className="about-text-wrapper">
                            <motion.p className="about-paragraph" style={paragraphOneRevealStyle}>
                                I'm <strong className="about-name">Neeraj</strong>, a MERN Stack Developer who enjoys turning ideas into working, practical
                                products. My background in Electronics and Communication Engineering at IIIT Bhagalpur
                                gave me a strong foundation in problem-solving and systems thinking, which now shapes
                                how I approach building software.
                            </motion.p>

                            <motion.p className="about-paragraph" style={paragraphTwoRevealStyle}>
                                I work primarily with React, Node.js, Express.js, and MongoDB — building REST APIs,
                                handling authentication, and connecting frontend and backend into complete
                                applications. I'm also exploring how AI can be integrated into everyday full-stack
                                projects to make them smarter and more useful.
                            </motion.p>

                            <motion.p className="about-paragraph" style={paragraphThreeRevealStyle}>
                                Projects like NCodeX and DeadlineZero reflect how I like to learn — by building
                                real, functioning applications rather than just following tutorials. I'm continuously
                                improving, and every project pushes me closer to writing cleaner code and shipping
                                more capable products.
                            </motion.p>

                            <motion.div className="about-highlights" style={highlightsRevealStyle}>
                                {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                                    <div className="about-highlight-item" key={label}>
                                        <Icon className="about-highlight-icon" aria-hidden="true" />
                                        <span className="about-highlight-label">{label}</span>
                                    </div>
                                ))}
                            </motion.div>

                            <motion.div className="about-actions" style={actionRevealStyle}>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    icon={FaArrowRight}
                                    iconPosition="right"
                                    onClick={handleConnectClick}
                                >
                                    Let's Connect
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </SectionContainer>
    );
};

export default About;
