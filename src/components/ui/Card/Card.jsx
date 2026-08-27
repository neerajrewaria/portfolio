import { motion } from "framer-motion";

const Card = ({
    children,
    className = "",
    variant = "default",
    hoverEffect = true,
    onClick,
    ...props
}) => {
    const variants = {
        default: "card-default",
        elevated: "card-elevated",
        bordered: "card-bordered",
        ghost: "card-ghost"
    };

    const hoverVariants = hoverEffect
        ? {
            initial: { y: 0 },
            whileHover: { y: -4 },
            transition: { duration: 0.3 }
        }
        : {};

    return (
        <motion.div
            className={`card ${variants[variant]} ${className}`}
            onClick={onClick}
            {...hoverVariants}
            {...props}
        >
            {children}
        </motion.div>
    );
};

/* Card sub-components */

Card.Header = ({ children, className = "", ...props }) => (
    <div className={`card-header ${className}`} {...props}>
        {children}
    </div>
);

Card.Body = ({ children, className = "", ...props }) => (
    <div className={`card-body ${className}`} {...props}>
        {children}
    </div>
);

Card.Footer = ({ children, className = "", ...props }) => (
    <div className={`card-footer ${className}`} {...props}>
        {children}
    </div>
);

export default Card;
