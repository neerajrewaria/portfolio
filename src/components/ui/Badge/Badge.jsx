import { motion } from "framer-motion";

const Badge = ({ children, className = "", variant = "primary", size = "md" }) => {
    const variants = {
        primary: "badge-primary",
        secondary: "badge-secondary",
        success: "badge-success",
        warning: "badge-warning",
        danger: "badge-danger"
    };

    const sizes = {
        sm: "badge-sm",
        md: "badge-md",
        lg: "badge-lg"
    };

    return (
        <motion.span
            className={`badge ${variants[variant]} ${sizes[size]} ${className}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
        >
            {children}
        </motion.span>
    );
};

export default Badge;
