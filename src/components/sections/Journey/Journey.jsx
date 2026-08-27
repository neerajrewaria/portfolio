import { motion, useReducedMotion } from "framer-motion";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Badge from "../../ui/Badge/Badge";
import { timeline } from "../../../data/timeline";
import "./Journey.css";

const Journey = () => {
    const shouldReduceMotion = useReducedMotion();

    const eventVariants = {
        hidden: (direction) => ({
            opacity: 0,
            x: shouldReduceMotion ? 0 : direction * 48,
            y: shouldReduceMotion ? 0 : 16,
            filter: shouldReduceMotion ? "none" : "blur(4px)"
        }),
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            filter: "blur(0px)",
            transition: {
                duration: shouldReduceMotion ? 0.01 : 0.65,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    const markerVariants = {
        hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.25 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                delay: shouldReduceMotion ? 0 : 0.28,
                type: "spring",
                stiffness: 280,
                damping: 18
            }
        }
    };

    return (
        <SectionContainer id="journey" className="journey-section">
            <SectionHeading
                subtitle="My Growth Story"
                title="Student Journey"
                description="A timeline of my learning journey and key milestones as a developer"
            />

            <div className="journey-timeline">
                {timeline.map((event, index) => (
                    <motion.div
                        key={event.id}
                        className={`journey-event ${index % 2 === 0 ? "journey-event-left" : "journey-event-right"}`}
                        custom={index % 2 === 0 ? -1 : 1}
                        variants={eventVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.35 }}
                    >
                        <motion.article
                            className="journey-event-card"
                            whileHover={shouldReduceMotion ? {} : { y: -4 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                        >
                            <div className="journey-event-year">
                                <Badge variant="primary">{event.year}</Badge>
                            </div>

                            <h3 className="journey-event-title">{event.title}</h3>
                            <p className="journey-event-description">{event.description}</p>

                            <motion.div className="journey-event-marker" variants={markerVariants} />
                        </motion.article>
                    </motion.div>
                ))}
            </div>
        </SectionContainer>
    );
};

export default Journey;
