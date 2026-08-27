import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import Button from "../Button/Button";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./Navbar.css";

const NAV_LINKS = [
    { label: "About", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Skills", href: "#skills", id: "skills" },
    { label: "Experience", href: "#experience", id: "experience" },
    { label: "Contact", href: "#contact", id: "contact" }
];

const MOBILE_MENU_ID = "primary-navigation-mobile";

const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(NAV_LINKS[0].id);
    const prefersReducedMotion = useReducedMotion();

    const drawerRef = useRef(null);
    const toggleButtonRef = useRef(null);
    const firstMobileLinkRef = useRef(null);

    /* ---------- Scroll-spy: highlight the section below the fixed header ---------- */
    useEffect(() => {
        let frameId;

        const updateActiveSection = () => {
            const headerOffset = window.innerWidth <= 1023 ? 64 : 72;
            const detectionLine = headerOffset + 40;
            const sections = NAV_LINKS
                .map((link) => ({ id: link.id, element: document.getElementById(link.id) }))
                .filter(({ element }) => element);

            const currentSection = sections.find(({ element }) => {
                const bounds = element.getBoundingClientRect();
                return bounds.top <= detectionLine && bounds.bottom > detectionLine;
            }) || sections.reduce((active, section) => {
                const sectionTop = section.element.getBoundingClientRect().top;
                return sectionTop <= detectionLine ? section : active;
            }, sections[0]);

            if (currentSection?.id) {
                setActiveSection(currentSection.id);
            }
        };

        const handleScroll = () => {
            cancelAnimationFrame(frameId);
            frameId = requestAnimationFrame(updateActiveSection);
        };

        updateActiveSection();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    /* ---------- Escape key closes the mobile menu ---------- */
    useEffect(() => {
        if (!isMobileMenuOpen) return undefined;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMobileMenuOpen(false);
                toggleButtonRef.current?.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMobileMenuOpen]);

    /* ---------- Click outside closes the mobile menu ---------- */
    useEffect(() => {
        if (!isMobileMenuOpen) return undefined;

        const handlePointerDown = (event) => {
            const clickedInsideDrawer = drawerRef.current?.contains(event.target);
            const clickedToggle = toggleButtonRef.current?.contains(event.target);

            if (!clickedInsideDrawer && !clickedToggle) {
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [isMobileMenuOpen]);

    /* ---------- Lock body scroll + move focus while menu is open ---------- */
    useEffect(() => {
        if (isMobileMenuOpen) {
            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            firstMobileLinkRef.current?.focus();

            return () => {
                document.body.style.overflow = previousOverflow;
            };
        }
        return undefined;
    }, [isMobileMenuOpen]);

    const scrollToTarget = (targetId) => {
        const element = document.getElementById(targetId);
        if (!element) return;
        element.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });
    };

    const handleNavClick = (event, href, id) => {
        event.preventDefault();
        setIsMobileMenuOpen(false);
        scrollToTarget(id);
        setActiveSection(id);
    };

    const handleBrandClick = (event) => {
        event.preventDefault();
        setIsMobileMenuOpen(false);
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    };

    const handleResumeClick = () => {
        setIsMobileMenuOpen(false);
        scrollToTarget("contact");
    };

    const mobileMenuVariants = {
        hidden: { opacity: 0, x: prefersReducedMotion ? 0 : 40 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: prefersReducedMotion ? 0 : 40 }
    };

    const backdropVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
        exit: { opacity: 0 }
    };

    const menuItemVariants = {
        hidden: { opacity: 0, x: prefersReducedMotion ? 0 : 16 },
        visible: (i) => ({
            opacity: 1,
            x: 0,
            transition: { delay: prefersReducedMotion ? 0 : i * 0.06 }
        })
    };

    return (
        <motion.nav
            className="navbar navbar-visible"
            aria-label="Site header"
        >
            <div className="navbar-container">
                <div className="navbar-logo-section">
                    <a href="#top" className="navbar-logo" onClick={handleBrandClick}>
                        Neeraj<span className="navbar-logo-accent">.</span>
                    </a>
                </div>

                <div className="navbar-desktop-menu">
                    <ul className="navbar-links">
                        {NAV_LINKS.map((link) => {
                            const isActive = activeSection === link.id;
                            return (
                                <li key={link.id}>
                                    <a
                                        href={link.href}
                                        className={`navbar-link${isActive ? " navbar-link-active" : ""}`}
                                        aria-current={isActive ? "true" : undefined}
                                        onClick={(e) => handleNavClick(e, link.href, link.id)}
                                    >
                                        {isActive && <span className="navbar-link-dot" aria-hidden="true" />}
                                        {link.label}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="navbar-actions">
                    <ThemeToggle />
                    <Button
                        variant="primary"
                        size="sm"
                        className="navbar-resume-button"
                        onClick={handleResumeClick}
                    >
                        Resume
                    </Button>
                    <button
                        ref={toggleButtonRef}
                        type="button"
                        className="navbar-mobile-toggle"
                        onClick={() => setIsMobileMenuOpen((open) => !open)}
                        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls={MOBILE_MENU_ID}
                    >
                        {isMobileMenuOpen ? (
                            <FaTimes className="navbar-menu-icon" aria-hidden="true" />
                        ) : (
                            <FaBars className="navbar-menu-icon" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            className="navbar-backdrop"
                            variants={backdropVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                            aria-hidden="true"
                        />
                        <motion.div
                            id={MOBILE_MENU_ID}
                            ref={drawerRef}
                            className="navbar-mobile-menu"
                            variants={mobileMenuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Navigation menu"
                        >
                            <ul className="navbar-mobile-links">
                                {NAV_LINKS.map((link, index) => {
                                    const isActive = activeSection === link.id;
                                    return (
                                        <motion.li
                                            key={link.id}
                                            custom={index}
                                            variants={menuItemVariants}
                                            initial="hidden"
                                            animate="visible"
                                        >
                                            <a
                                                href={link.href}
                                                ref={index === 0 ? firstMobileLinkRef : null}
                                                className={`navbar-mobile-link${isActive ? " navbar-mobile-link-active" : ""}`}
                                                aria-current={isActive ? "true" : undefined}
                                                onClick={(e) => handleNavClick(e, link.href, link.id)}
                                            >
                                                {link.label}
                                            </a>
                                        </motion.li>
                                    );
                                })}
                            </ul>
                            <Button
                                variant="primary"
                                className="navbar-mobile-resume"
                                onClick={handleResumeClick}
                            >
                                Resume
                            </Button>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;