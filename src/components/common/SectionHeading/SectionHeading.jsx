import { motion } from "framer-motion";

const SectionHeading = ({
    title,
    subtitle,
    description,
    badge,
    className = "",
    align = "center"
}) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <motion.div
            className={`section-heading section-heading-${align} ${className}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            {badge && (
                <motion.div
                    className="section-heading-badge"
                    variants={itemVariants}
                >
                    {badge}
                </motion.div>
            )}
            {subtitle && (
                <motion.div
                    className="section-heading-subtitle"
                    variants={itemVariants}
                >
                    {subtitle}
                </motion.div>
            )}
            <motion.h2 className="section-heading-title" variants={itemVariants}>
                {title}
            </motion.h2>
            {description && (
                <motion.p
                    className="section-heading-description"
                    variants={itemVariants}
                >
                    {description}
                </motion.p>
            )}
        </motion.div>
    );
};

export default SectionHeading;
