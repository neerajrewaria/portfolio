import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionContainer from "../../common/SectionContainer/SectionContainer";
import SectionHeading from "../../common/SectionHeading/SectionHeading";
import Button from "../../common/Button/Button";
import Card from "../../ui/Card/Card";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import "./Contact.css";

const CONTACT_EMAIL = "";

const Contact = () => {
    const shouldReduceMotion = useReducedMotion();
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState("");

    const contactMethods = [
        {
            id: 1,
            icon: FaEnvelope,
            title: "Email",
            value: "Available on request",
            href: null
        },
        {
            id: 2,
            icon: FaPhone,
            title: "Phone",
            value: "Available on request",
            href: null
        },
        {
            id: 3,
            icon: FaMapMarkerAlt,
            title: "Location",
            value: "Bhagalpur, Bihar, India",
            href: null
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
        visible: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0.01 : 0.6 } }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormState((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage("");

        if (!CONTACT_EMAIL) {
            setSubmitMessage("Contact details will be added soon. Please connect through the available links.");
            setIsSubmitting(false);
            return;
        }

        const subject = encodeURIComponent(formState.subject || "Portfolio Inquiry");
        const body = encodeURIComponent(
            `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`
        );

        if (typeof window !== "undefined") {
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        }

        setFormState({ name: "", email: "", subject: "", message: "" });
        setSubmitMessage("Your message is ready to send in your email app.");
        setIsSubmitting(false);
    };

    return (
        <SectionContainer id="contact" className="contact-section">
            <SectionHeading
                subtitle="Let's Connect"
                title="Get In Touch"
                description="Feel free to reach out with any inquiries or collaboration opportunities"
            />

            <motion.div
                className="contact-content"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
            >
                <motion.div className="contact-methods" variants={containerVariants}>
                    {contactMethods.map((method) => {
                        const IconComponent = method.icon;
                        return (
                            <motion.div
                                key={method.id}
                                className="contact-method-item"
                                variants={itemVariants}
                            >
                                <Card variant="elevated" className="contact-method-card">
                                    <IconComponent className="contact-method-icon" />
                                    <h3 className="contact-method-title">{method.title}</h3>
                                    <div className="contact-method-value">
                                        {method.value}
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>

                <motion.div className="contact-form-wrapper" variants={itemVariants}>
                    <Card variant="elevated" className="contact-form-card">
                        <h3 className="contact-form-title">Send Me a Message</h3>
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="contact-form-group">
                                <label htmlFor="name" className="contact-form-label">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleInputChange}
                                    placeholder="Your name"
                                    className="contact-form-input"
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="email" className="contact-form-label">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleInputChange}
                                    placeholder="your@email.com"
                                    className="contact-form-input"
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="subject" className="contact-form-label">
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formState.subject}
                                    onChange={handleInputChange}
                                    placeholder="What's this about?"
                                    className="contact-form-input"
                                    required
                                />
                            </div>

                            <div className="contact-form-group">
                                <label htmlFor="message" className="contact-form-label">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formState.message}
                                    onChange={handleInputChange}
                                    placeholder="Your message here..."
                                    rows={5}
                                    className="contact-form-textarea"
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                isLoading={isSubmitting}
                                icon={FaPaperPlane}
                                iconPosition="right"
                                className="contact-form-submit"
                            >
                                Send Message
                            </Button>
                            {submitMessage && (
                                <p className="contact-form-success">{submitMessage}</p>
                            )}
                        </form>
                    </Card>
                </motion.div>
            </motion.div>

        </SectionContainer>
    );
};

export default Contact;
