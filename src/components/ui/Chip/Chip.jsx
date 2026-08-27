import { motion } from "framer-motion";

const Chip = ({
    label,
    icon: Icon,
    onDelete,
    className = "",
    variant = "filled",
    size = "md"
}) => {
    const variants = {
        filled: "chip-filled",
        outlined: "chip-outlined",
        elevated: "chip-elevated"
    };

    const sizes = {
        sm: "chip-sm",
        md: "chip-md",
        lg: "chip-lg"
    };

    return (
        <motion.div
            className={`chip ${variants[variant]} ${sizes[size]} ${className}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
        >
            {Icon && <Icon className="chip-icon" />}
            <span className="chip-label">{label}</span>
            {onDelete && (
                <button
                    className="chip-delete-button"
                    onClick={onDelete}
                    aria-label={`Delete ${label}`}
                >
                    ×
                </button>
            )}
        </motion.div>
    );
};

export default Chip;
