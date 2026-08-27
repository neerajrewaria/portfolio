import { motion } from "framer-motion";

const LoadingSpinner = ({
    size = "md",
    variant = "primary",
    className = "",
    fullScreen = false,
    ...props
}) => {
    const sizes = {
        sm: "loading-spinner-sm",
        md: "loading-spinner-md",
        lg: "loading-spinner-lg",
        xl: "loading-spinner-xl"
    };

    const variants = {
        primary: "loading-spinner-primary",
        secondary: "loading-spinner-secondary",
        accent: "loading-spinner-accent"
    };

    const spinnerVariants = {
        animate: {
            rotate: 360
        }
    };

    const spinnerContent = (
        <motion.div
            className={`loading-spinner ${sizes[size]} ${variants[variant]} ${className}`}
            animate="animate"
            variants={spinnerVariants}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear"
            }}
            {...props}
        >
            <div className="loading-spinner-dot" />
        </motion.div>
    );

    if (fullScreen) {
        return (
            <motion.div
                className="loading-spinner-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                {spinnerContent}
            </motion.div>
        );
    }

    return spinnerContent;
};

export default LoadingSpinner;
