import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button/Button";

const NotFound = () => {
    const navigate = useNavigate();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { duration: 0.6 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <motion.div
            className="not-found-page"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <div className="not-found-container">
                <motion.div className="not-found-content" variants={containerVariants}>
                    <motion.h1 className="not-found-code" variants={itemVariants}>
                        404
                    </motion.h1>

                    <motion.h2 className="not-found-title" variants={itemVariants}>
                        Page Not Found
                    </motion.h2>

                    <motion.p className="not-found-description" variants={itemVariants}>
                        Sorry, the page you're looking for doesn't exist. It might have been moved or
                        deleted. Let me help you find what you need.
                    </motion.p>

                    <motion.div
                        className="not-found-actions"
                        variants={itemVariants}
                    >
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => navigate("/")}
                        >
                            Go Back Home
                        </Button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="not-found-illustration"
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                >
                    <div className="not-found-placeholder">
                        🚀
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default NotFound;
