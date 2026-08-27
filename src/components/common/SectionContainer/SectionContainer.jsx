import { motion } from "framer-motion";

const SectionContainer = ({
    children,
    className = "",
    id,
    fullHeight = false
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <motion.section
            id={id}
            className={`section-container ${fullHeight ? "section-full-height" : ""} ${className}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            {children}
        </motion.section>
    );
};

export default SectionContainer;
