import { motion } from "framer-motion";

const Container = ({
    children,
    className = "",
    size = "xl",
    padding = "lg",
    centered = true,
    as = "div",
    ...props
}) => {
    const sizes = {
        sm: "container-sm",
        md: "container-md",
        lg: "container-lg",
        xl: "container-xl",
        "2xl": "container-2xl",
        full: "container-full"
    };

    const paddings = {
        none: "container-padding-none",
        sm: "container-padding-sm",
        md: "container-padding-md",
        lg: "container-padding-lg",
        xl: "container-padding-xl"
    };

    const Component = as === "div" ? motion.div : motion[as] || motion.div;

    return (
        <Component
            className={`container ${sizes[size]} ${paddings[padding]} ${centered ? "container-centered" : ""
                } ${className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Container;
