import deadlineZeroImage from "../assets/images/DeadlineAi.png";
import studyNotionImage from "../assets/images/NCodeXAi.png";

export const projects = [
    {
        id: 1,
        name: "DeadlineZero",
        projectType: "AI productivity platform",
        projectNote: "My second major MERN project and first real application integrating AI into a practical workflow.",
        shortDescription: "An AI-powered productivity platform for turning deadlines and tasks into a focused daily plan.",
        fullDescription: "DeadlineZero helps users organize tasks and manage daily workloads more effectively. Google Gemini powers task generation and an AI Daily Planner, while dashboards, analytics, and calendar support make progress easy to understand and act on.",
        image: deadlineZeroImage,
        techStack: ["React.js", "Redux Toolkit", "React Router", "Axios", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Google Gemini API", "Google Calendar", "Cloudinary", "Vercel", "Railway/Render"],
        keyFeatures: [
            "Google Gemini task generation and AI-assisted daily planning",
            "Prioritized task management with deadlines and clear status tracking",
            "Personalized dashboard, productivity statistics, and visual analytics",
            "Google Calendar integration with protected JWT-based user flows"
        ],
        githubUrl: "#",
        liveUrl: "#",
        caseStudyUrl: "/project/1",
        featured: true
    },
    {
        id: 2,
        name: "StudyNotion",
        projectType: "Learning management system",
        projectNote: "My first major full-stack CRUD application — built to understand real multi-role workflows end to end.",
        shortDescription: "A full-stack MERN learning platform with distinct student, instructor, and administrator experiences.",
        fullDescription: "StudyNotion is a complete Learning Management System built with the MERN stack. Students can discover and enroll in courses, access lectures, and follow their progress. Instructors create and manage course content, while administrators oversee the platform. It brings together frontend interfaces, APIs, database workflows, authorization, payments, and media handling.",
        image: studyNotionImage,
        techStack: ["React.js", "Redux Toolkit", "React Router", "JavaScript", "HTML", "CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcrypt", "Cloudinary", "REST APIs", "Razorpay"],
        keyFeatures: [
            "Role-specific workflows for students, instructors, and administrators",
            "Course authoring, enrollment, lecture access, and progress tracking",
            "Secure authentication, authorization, and protected experiences",
            "Cloudinary media handling, Razorpay payments, and REST API architecture"
        ],
        githubUrl: "#",
        liveUrl: "#",
        caseStudyUrl: "/project/2",
        featured: true
    }
];
