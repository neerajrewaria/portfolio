import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaCodepen, FaDiscord } from "react-icons/fa";
import { motion } from "framer-motion";
import { socials } from "../../../data/socials";

const SocialLinks = ({ className = "", direction = "horizontal", size = "md" }) => {
    const iconMap = {
        FaGithub,
        FaLinkedin,
        FaTwitter,
        FaEnvelope,
        FaCodepen,
        FaDiscord
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 }
    };

    const sizes = {
        sm: "social-links-sm",
        md: "social-links-md",
        lg: "social-links-lg"
    };

    const directions = {
        horizontal: "social-links-horizontal",
        vertical: "social-links-vertical"
    };

    const displayedSocials = socials.filter((social) => social.display);

    return (
        <motion.div
            className={`social-links ${directions[direction]} ${sizes[size]} ${className}`}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {displayedSocials.map((social) => {
                const IconComponent = iconMap[social.icon];
                return (
                    <motion.a
                        key={social.id}
                        href={social.url}
                        className="social-links-item"
                        title={social.name}
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={itemVariants}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {IconComponent && <IconComponent className="social-links-icon" />}
                    </motion.a>
                );
            })}
        </motion.div>
    );
};

export default SocialLinks;
