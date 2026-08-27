import { motion } from "framer-motion";
import { useScrollPosition } from "../../../hooks";

const ScrollProgress = ({ className = "" }) => {
    const scrollPosition = useScrollPosition();

    const scrollHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
    );
    const scrollPercentage = (scrollPosition / scrollHeight) * 100;

    return (
        <motion.div
            className={`scroll-progress ${className}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: scrollPercentage / 100 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
        />
    );
};

export default ScrollProgress;
