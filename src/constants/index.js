const navLinks = [
    {
        id: 1,
        name: "Projects",
        type: "finder",
    },
    {
        id: 3,
        name: "Contact",
        type: "contact",
    },
    {
        id: 4,
        name: "Resume",
        type: "resume",
    },
];

const navIcons = [
    {
        id: 1,
        img: "/icons/wifi.svg",
    },
    {
        id: 2,
        img: "/icons/search.svg",
    },
    {
        id: 3,
        img: "/icons/user.svg",
    },
    {
        id: 4,
        img: "/icons/mode.svg",
    },
];

const dockApps = [
    {
        id: "finder",
        name: "Portfolio", // was "Finder"
        icon: "finder.png",
        canOpen: true,
    },
    {
        id: "safari",
        name: "Articles", // was "Safari"
        icon: "safari.png",
        canOpen: true,
    },
    {
        id: "photos",
        name: "Gallery", // was "Photos"
        icon: "photos.png",
        canOpen: true,
    },
    {
        id: "contact",
        name: "Contact", // or "Get in touch"
        icon: "contact.png",
        canOpen: true,
    },
    {
        id: "terminal",
        name: "Skills", // was "Terminal"
        icon: "terminal.png",
        canOpen: true,
    },
    {
        id: "trash",
        name: "Archive", // was "Trash"
        icon: "trash.png",
        canOpen: false,
    },
];

const blogPosts = [
    {
        id: 1,
        date: "Jan 1, 2026",
        title: "My First Blog Post",
        image: "/images/blog1.png",
        link: "#",
    },
    {
        id: 2,
        date: "Feb 15, 2026",
        title: "Learning React and Next.js",
        image: "/images/blog2.png",
        link: "#",
    },
    {
        id: 3,
        date: "Mar 10, 2026",
        title: "Building Interactive Portfolios",
        image: "/images/blog3.png",
        link: "#",
    },
];

const techStack = [
    {
        category: "Languages",
        items: ["JavaScript", "Python", "C", "Java"],
    },
    {
        category: "Frontend",
        items: ["React.js", "Next.js", "Tailwind CSS"],
    },
    {
        category: "Backend & BaaS",
        items: ["Firebase", "Authentication", "Firestore", "Realtime DB"],
    },
    {
        category: "Tools & Deploy",
        items: ["Git", "Vercel"],
    },
    {
        category: "AI/ML",
        items: ["OpenCV", "PyTorch", "Prompt Engineering"],
    },
];

const socials = [
    {
        id: 1,
        text: "Github",
        icon: "/icons/github.svg",
        bg: "#f4656b",
        link: "https://github.com/Saathvik-Developer",
    },
    {
        id: 2,
        text: "Email",
        icon: "/icons/user.svg",
        bg: "#4bcb63",
        link: "mailto:work.saathvik@gmail.com",
    },
];

const photosLinks = [
    {
        id: 1,
        icon: "/icons/gicon1.svg",
        title: "Library",
    },
    {
        id: 2,
        icon: "/icons/gicon2.svg",
        title: "Memories",
    },
    {
        id: 3,
        icon: "/icons/file.svg",
        title: "Places",
    },
    {
        id: 4,
        icon: "/icons/gicon4.svg",
        title: "People",
    },
    {
        id: 5,
        icon: "/icons/gicon5.svg",
        title: "Favorites",
    },
];

const gallery = [
    {
        id: 1,
        img: "/portfolio/1000092324.jpg.jpeg",
    },
    {
        id: 2,
        img: "/portfolio/1000092325.jpg.jpeg",
    },
    {
        id: 3,
        img: "/portfolio/1000092327.jpg.jpeg",
    },
    {
        id: 4,
        img: "/portfolio/1000092320.jpg.jpeg",
    },
];

export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
};

const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
        // ▶ Project 1
        {
            id: 5,
            name: "WhatsApp Clone",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-5", // icon position inside Finder
            windowPosition: "top-[5vh] left-5", // optional: Finder window position
            children: [
                {
                    id: 1,
                    name: "WhatsApp Clone.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Real-Time Messaging Platform | Next.js, Tailwind, Firebase",
                        "Built full-stack real-time chat app with email authentication and live message sync.",
                        "Implemented accurate 'last seen' tracking using Firebase listeners.",
                    ],
                },
                {
                    id: 2,
                    name: "gamerswhatsapp.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://gamerswhatsapp.vercel.app",
                    position: "top-10 right-20",
                },
            ],
        },

        // ▶ Project 2
        {
            id: 6,
            name: "Bumble Prep",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 right-80",
            windowPosition: "top-[20vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Bumble Prep.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 right-10",
                    description: [
                        "AI Mock Interview Platform | Next.js, Tailwind, Vapi",
                        "Developed voice-based AI interview simulator for realistic mock interview practice.",
                        "Integrated real-time voice AI APIs and built end-to-end product independently.",
                        "Focused on solving interview confidence gap for students.",
                    ],
                },
            ],
        },

        // ▶ Project 3
        {
            id: 7,
            name: "Movie Booking Platform",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-10 left-80",
            windowPosition: "top-[33vh] left-7",
            children: [
                {
                    id: 1,
                    name: "Movie Booking.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "College Movie Booking Platform | React, Firebase",
                        "Built live booking system for college movie screening (pokiri.vercel.app).",
                        "Implemented real-time seat allocation and user authentication.",
                        "Received ₹2000 appreciation reward for successful deployment.",
                    ],
                },
                {
                    id: 2,
                    name: "pokiri.com",
                    icon: "/images/safari.png",
                    kind: "file",
                    fileType: "url",
                    href: "https://pokiri.vercel.app",
                    position: "top-10 right-20",
                },
            ],
        },
        // ▶ Project 4
        {
            id: 8,
            name: "Virtual Keyboard",
            icon: "/images/folder.png",
            kind: "folder",
            position: "top-52 left-10",
            windowPosition: "top-[40vh] left-10",
            children: [
                {
                    id: 1,
                    name: "Virtual Keyboard.txt",
                    icon: "/images/txt.png",
                    kind: "file",
                    fileType: "txt",
                    position: "top-5 left-10",
                    description: [
                        "Gesture-Based Virtual Keyboard | Python, OpenCV, PyTorch",
                        "Designed computer vision system to detect hand gestures and convert to typed input.",
                        "Implemented gesture recognition pipeline using OpenCV and PyTorch.",
                    ],
                },
            ],
        },
    ],
};

const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-5",
            imageUrl: "/portfolio/1000092323.webp",
        },
        {
            id: 2,
            name: "casual-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-28 right-72",
            imageUrl: "/portfolio/1000092320.jpg.jpeg",
        },
        {
            id: 3,
            name: "conference-me.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/portfolio/1000092322.jpg.jpeg",
        },
        {
            id: 4,
            name: "about-me.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-60 left-5",
            subtitle: "Meet the Developer Behind the Code",
            image: "/portfolio/1000092323.webp",
            description: [
                "Hey! I’m Saathvik 👋, a B.Tech CSE (Cyber Security) student at Geethanjali College of Engineering & Technology.",
                "I've been a self-taught developer since 8th grade, with an ownership-driven, product-focused engineering mindset.",
                "I specialize in JavaScript, React.js, Next.js, and integrating AI/ML workflows using OpenCV and PyTorch.",
                "Currently, I am also the Technical Lead at a College Media & PR Agency where I coordinate creative and technical teams.",
                "When I'm not building real-time apps, you'll find me winning CTFs or participating in prompt engineering workshops!"
            ],
        },
    ],
};

const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "Resume.pdf",
            icon: "/images/pdf.png",
            kind: "file",
            fileType: "pdf",
            // you can add `href` if you want to open a hosted resume
            // href: "/your/resume/path.pdf",
        },
    ],
};

const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
        {
            id: 1,
            name: "trash1.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-10 left-10",
            imageUrl: "/images/trash-1.png",
        },
        {
            id: 2,
            name: "trash2.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-40 left-80",
            imageUrl: "/images/trash-2.png",
        },
    ],
};

export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
    finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
    imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };