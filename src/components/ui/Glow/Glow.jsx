import { motion } from "framer-motion";

const Glow = ({
    children,
    className = "",
    intensity = "md",
    color = "blue",
    animated = true
}) => {
    const intensities = {
        sm: "glow-sm",
        md: "glow-md",
        lg: "glow-lg"
    };

    const colors = {
        blue: "glow-blue",
        purple: "glow-purple",
        cyan: "glow-cyan",
        pink: "glow-pink",
        green: "glow-green"
    };

    const animationVariants = animated
        ? {
            animate: {
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.05, 1]
            }
        }
        : {};

    return (
        <motion.div
            className={`glow ${intensities[intensity]} ${colors[color]} ${className}`}
            transition={{ duration: 3, repeat: Infinity }}
            {...animationVariants}
        >
            {children}
        </motion.div>
    );
};

export default Glow;
