import { motion } from "framer-motion";

const IconButton = ({
    icon: Icon,
    className = "",
    variant = "default",
    size = "md",
    disabled = false,
    isLoading = false,
    onClick,
    title,
    ariaLabel,
    ...props
}) => {
    const variants = {
        default: "icon-button-default",
        primary: "icon-button-primary",
        secondary: "icon-button-secondary",
        outline: "icon-button-outline",
        ghost: "icon-button-ghost",
        danger: "icon-button-danger"
    };

    const sizes = {
        sm: "icon-button-sm",
        md: "icon-button-md",
        lg: "icon-button-lg",
        xl: "icon-button-xl"
    };

    return (
        <motion.button
            className={`icon-button ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            onClick={onClick}
            title={title}
            aria-label={ariaLabel || title}
            whileHover={!disabled ? { scale: 1.1 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
            transition={{ duration: 0.2 }}
            {...props}
        >
            {isLoading ? (
                <motion.div
                    className="icon-button-loader"
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                >
                    ●
                </motion.div>
            ) : (
                Icon && <Icon className="icon-button-icon" />
            )}
        </motion.button>
    );
};

export default IconButton;
