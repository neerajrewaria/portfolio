import { motion } from "framer-motion";

const Tag = ({ label, onRemove, className = "", variant = "default" }) => {
    const variants = {
        default: "tag-default",
        outline: "tag-outline",
        filled: "tag-filled"
    };

    return (
        <motion.div
            className={`tag ${variants[variant]} ${className}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
        >
            <span className="tag-label">{label}</span>
            {onRemove && (
                <button
                    className="tag-remove-button"
                    onClick={onRemove}
                    aria-label={`Remove ${label}`}
                >
                    ×
                </button>
            )}
        </motion.div>
    );
};

export default Tag;
