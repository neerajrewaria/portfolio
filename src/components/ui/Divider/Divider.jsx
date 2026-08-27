import { motion } from "framer-motion";

const Divider = ({
    variant = "solid",
    orientation = "horizontal",
    spacing = "md",
    className = "",
    children,
    ...props
}) => {
    const variants = {
        solid: "divider-solid",
        dashed: "divider-dashed",
        dotted: "divider-dotted",
        gradient: "divider-gradient"
    };

    const orientations = {
        horizontal: "divider-horizontal",
        vertical: "divider-vertical"
    };

    const spacings = {
        sm: "divider-spacing-sm",
        md: "divider-spacing-md",
        lg: "divider-spacing-lg",
        xl: "divider-spacing-xl"
    };

    return (
        <motion.div
            className={`divider ${variants[variant]} ${orientations[orientation]} ${spacings[spacing]} ${className}`}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            {...props}
        >
            {children && (
                <span className="divider-content">{children}</span>
            )}
        </motion.div>
    );
};

export default Divider;
