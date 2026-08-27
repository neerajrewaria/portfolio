import { motion } from "framer-motion";

const Button = ({
    children,
    className = "",
    variant = "primary",
    size = "md",
    disabled = false,
    isLoading = false,
    onClick,
    icon: Icon,
    iconPosition = "left",
    ...props
}) => {
    const variants = {
        primary: "button-primary",
        secondary: "button-secondary",
        outline: "button-outline",
        ghost: "button-ghost",
        danger: "button-danger"
    };

    const sizes = {
        sm: "button-sm",
        md: "button-md",
        lg: "button-lg"
    };

    return (
        <motion.button
            className={`button ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled || isLoading}
            onClick={onClick}
            whileHover={!disabled ? { scale: 1.02 } : {}}
            whileTap={!disabled ? { scale: 0.98 } : {}}
            transition={{ duration: 0.2 }}
            {...props}
        >
            {isLoading ? (
                <span className="button-loader">●●●</span>
            ) : (
                <span className="button-content">
                    {Icon && iconPosition === "left" && (
                        <Icon className="button-icon" />
                    )}
                    {children}
                    {Icon && iconPosition === "right" && (
                        <Icon className="button-icon" />
                    )}
                </span>
            )}
        </motion.button>
    );
};

export default Button;
