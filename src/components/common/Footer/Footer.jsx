import { motion, useReducedMotion } from "framer-motion";
import "./Footer.css";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const shouldReduceMotion = useReducedMotion();

    const footerSections = [
        {
            title: "Navigation",
            links: [
                { label: "Home", href: "/" },
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" }
            ]
        },
        {
            title: "Explore",
            links: [
                { label: "Skills", href: "#skills" },
                { label: "Experience", href: "#experience" },
                { label: "Contact", href: "#contact" }
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const handleNavClick = (href) => {
        if (href.startsWith("#")) {
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <motion.footer
            className="footer"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            <div className="footer-container">
                <motion.div className="footer-content" variants={containerVariants}>
                    <motion.div className="footer-brand" variants={itemVariants}>
                        <h3 className="footer-logo">Portfolio</h3>
                        <p className="footer-description">
                            Building practical full-stack projects while learning, improving, and growing as a developer.
                        </p>
                    </motion.div>

                    <motion.div
                        className="footer-sections"
                        variants={containerVariants}
                    >
                        {footerSections.map((section) => (
                            <motion.div
                                key={section.title}
                                className="footer-section"
                                variants={itemVariants}
                            >
                                <h4 className="footer-section-title">{section.title}</h4>
                                <ul className="footer-section-links">
                                    {section.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="footer-link"
                                                target={
                                                    link.href.startsWith("http")
                                                        ? "_blank"
                                                        : undefined
                                                }
                                                rel={
                                                    link.href.startsWith("http")
                                                        ? "noopener noreferrer"
                                                        : undefined
                                                }
                                                onClick={(e) => {
                                                    if (link.href.startsWith("#")) {
                                                        e.preventDefault();
                                                        handleNavClick(link.href);
                                                    }
                                                }}
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    className="footer-divider"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.8 }}
                />

                <motion.div
                    className="footer-bottom"
                    variants={itemVariants}
                >
                    <p className="footer-copyright">
                        © {currentYear} All rights reserved. Built with React & Framer Motion.
                    </p>
                    <p className="footer-credit">
                        Designed & Developed by Neeraj
                    </p>
                </motion.div>
            </div>
        </motion.footer>
    );
};

export default Footer;
