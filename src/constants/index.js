export const SITE_CONFIG = {
    title: "Neeraj | Full Stack Developer",
    description: "ECE undergraduate at IIIT Bhagalpur building MERN and AI-powered applications",
    author: "Neeraj",
    email: "Available on request",
    phone: "Available on request",
    location: "Bhagalpur, Bihar, India"
};

export const NAVIGATION_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" }
];

export const BREAK_POINTS = {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1440
};

export const ANIMATION_VARIANTS = {
    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 }
    },
    slideInUp: {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 30 }
    },
    slideInDown: {
        initial: { opacity: 0, y: -30 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -30 }
    },
    slideInLeft: {
        initial: { opacity: 0, x: -30 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -30 }
    },
    slideInRight: {
        initial: { opacity: 0, x: 30 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 30 }
    }
};

export const ANIMATION_TRANSITION = {
    default: { duration: 0.5, ease: "easeInOut" },
    slow: { duration: 0.8, ease: "easeInOut" },
    fast: { duration: 0.3, ease: "easeInOut" }
};

export const THEME_CONFIG = {
    light: {
        background: "#ffffff",
        text: "#000000",
        accent: "#3b82f6"
    },
    dark: {
        background: "#0f172a",
        text: "#f1f5f9",
        accent: "#60a5fa"
    }
};
