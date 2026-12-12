export const navIcons = [
    { id: 1, img: "/icons/wifi.svg" },
    { id: 2, img: "/icons/search.svg" },
    { id: 3, img: "/icons/user.svg" },
    { id: 4, img: "/icons/mode.svg" },
];

export const dockApps = [
    { id: "finder", name: "Portfolio", icon: "finder.png", canOpen: true },
    { id: "safari", name: "Experience", icon: "safari.png", canOpen: true },
    { id: "certifications", name: "Certifications", icon: "photos.png", canOpen: true },
    { id: "contact", name: "Contact", icon: "contact.png", canOpen: true },
    { id: "terminal", name: "Skills", icon: "terminal.png", canOpen: true },
    { id: "trash", name: "Archive", icon: "trash.png", canOpen: false },
] as const;

export const resumeFile = {
    name: "KietPham_CV_Backend.pdf",
    url: "/files/resume.pdf",
};

export const techStack = [
    { category: "Languages", items: ["Java", "JavaScript", "TypeScript", "HTML/CSS"] },
    { category: "Backend", items: ["Spring Boot", "Node.js", "Express", "NestJS"] },
    { category: "Frontend", items: ["React"] },
    { category: "Databases", items: ["PostgreSQL", "MySQL"] },
    { category: "Version control", items: ["Git", "Gerrit"] },
    { category: "Tools", items: ["Docker", "Jira", "Supabase"] },
];

const workLocation = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        {
            id: 5,
            name: "Froggy Weather Platform",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5",
            windowPosition: "top-[5vh] left-5",
            children: [
                {
                    id: 1,
                    name: "Overview.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    subtitle: "Froggy Weather Platform",
                    description: [
                        "Full-stack Developer · Sep–Nov 2025 · Team of 4",
                        "TypeScript, NestJS, React, PostgreSQL, Prisma, and Supabase.",
                        "Documented backend endpoints with Swagger and built JWT authentication with access-token expiry and refresh-token rotation.",
                        "Built profile editing and backend APIs for follows, place check-ins, and visit tracking.",
                    ],
                },
            ],
        },
        {
            id: 6,
            name: "BrainTrain Application",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-44",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Overview.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    subtitle: "BrainTrain Application",
                    description: [
                        "Full-stack Developer · Oct 2025 · Personal project",
                        "Java, Spring Boot, Flutter, MySQL, and Docker.",
                        "Built four mini-games designed to exercise cognitive skills for people with mild cognitive impairment.",
                        "Implemented multi-criteria patient search for doctors and integrated Firebase Cloud Messaging for messages and notifications.",
                    ],
                },
                {
                    id: 2,
                    name: "Google Play",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://play.google.com/store/apps/details?id=com.bmeit2.braintrain",
                    position: "top-5 left-52",
                },
            ],
        },
        {
            id: 7,
            name: "Online Library Platform",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Overview.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    subtitle: "Online Library Platform",
                    description: [
                        "Backend Developer · Apr–Jun 2025 · Team of 2",
                        "JavaScript, Express, PostgreSQL, Prisma, and Supabase.",
                        "Implemented authentication and role-based authorization middleware.",
                        "Designed REST APIs for browsing books, managing the cart, and processing borrow orders. Configured Supabase Storage for book covers, book files, and user avatars.",
                    ],
                },
            ],
        },
    ],
};

const aboutLocation = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "About me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-5 left-10",
            subtitle: "Kiet Pham · Software Engineer",
            description: [
                "I build backend APIs and full-stack applications. My projects include authentication, content management, and workflows backed by relational databases.",
                "I studied Computer Science in the English Program at International University, VNU-HCMC (2022–2026). My GPA was 3.3/4.0.",
                "Languages: Vietnamese and English.",
            ],
        },
    ],
};

const resumeLocation = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: resumeFile.name,
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            position: "top-5 left-10",
        },
    ],
};

const trashLocation = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [],
};

export const locations = {
    work: workLocation,
    about: aboutLocation,
    resume: resumeLocation,
    trash: trashLocation,
};

export const INITIAL_Z_INDEX = 1000;

const initialWindow = {
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
};

export const WINDOW_CONFIG = {
    finder: { ...initialWindow },
    contact: { ...initialWindow },
    resume: { ...initialWindow },
    safari: { ...initialWindow },
    certifications: { ...initialWindow },
    terminal: { ...initialWindow },
    txtfile: { ...initialWindow },
    imgfile: { ...initialWindow },
};
