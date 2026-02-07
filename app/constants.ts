export interface project {
    name: string;
    date: string;
    description: string[],
    stack: string[],
    githubUrl?: string
}

export interface behanceProject {
    name: string;
    iframe: string;
}

export interface Certification {
    name: string;
    issuer: string;
    date: string;
    link?: string;
}

export interface Proficiency {
    name: string;
    src: string;
}

export interface MetadataConfig {
    title: string;
    description: string;
}

export interface NavItemConfig {
    name: string;
    href: string;
}

export interface ResumeConfig {
    filename: string;
    path: string;
}

export interface AboutMeContentConfig {
    title: string;
    paragraphs: string[];
}

export interface ContactSocialLink {
    name: string;
    href: string;
    icon: string; // Will store the string representation of the icon for dynamic rendering
}

export interface ContactPageConfig {
    pageTitle: string;
    messageFormTitle: string;
    findMeOnTitle: string;
    socialLinks: ContactSocialLink[];
}

export interface EmailConfig {
    subjectPrefix: string;
}

export interface PageHeadingsConfig {
    homeGreeting: string;
    homeIntro: string;
    work: string;
    proficiencies: string;
    certifications: string;
    artwork: string;
    aboutMe: string;
    contact: string;
}

export interface GlobalConfig {
    brandName: string;
    githubRepositoryLinkText: string;
}

const constants = {
    globalConfig: {
        brandName: "Subham A.",
        githubRepositoryLinkText: "GitHub Repository",
    },
    metadataConfig: {
        title: "Subham A. | Portfolio",
        description: "Subham A.'s personal portfolio website, showcasing projects and skills.",
    },
    navItemsConfig: [
        { name: "Home", href: "/" },
        { name: "Experience", href: "/work" },
        { name: "Proficiencies", href: "/skills" },
        { name: "Creative Projects", href: "/artwork" },
        { name: "About Me", href: "/about-me" },
        { name: "Contact", href: "/contact" },
    ],
    resumeConfig: {
        filename: "Subham Ashok Resume.pdf",
        path: "/Subham Ashok 25.pdf",
    },
    aboutMeContentConfig: {
        title: "About Me",
        paragraphs: [
            `Greetings! I am Subham A., a dedicated Software Engineer with a specialisation in constructing robust and scalable web applications. My professional journey commenced with a profound interest in leveraging technology to address real-world challenges and craft compelling user experiences.`,
            `Throughout my career, I have acquired comprehensive expertise in full-stack development, employing a diverse array of technologies. I am committed to continuous learning and innovation, and I consistently endeavour to produce clean, maintainable, and efficient code that yields high-performance solutions.`,
            `My areas of particular interest include cloud-native architectures, distributed systems, and modern frontend frameworks. I am a firm believer in the efficacy of collaboration and derive great satisfaction from working with teams to realise complex and ambitious projects. Beyond my professional pursuits, I actively explore emerging technologies and engage in continuous professional development.`,
        ],
    },
    contactPageConfig: {
        pageTitle: "Connect With Me",
        messageFormTitle: "Send a Message",
        findMeOnTitle: "Find Me On",
        socialLinks: [
            { name: "HackerRank", href: "https://www.hackerrank.com/profile/ashoksubham", icon: "FaHackerrank" },
            { name: "GitHub", href: "https://github.com/subhamashok", icon: "FaGithub" },
            { name: "Email", href: "mailto:s.ashok14nov@gmail.com", icon: "FaEnvelope" },
        ],
    },
    emailConfig: {
        subjectPrefix: `New message from `,
    },
    pageHeadingsConfig: {
        homeGreeting: "Greetings! I am",
        homeIntro: "A dedicated software engineer specializing in the development of robust and scalable web applications. Welcome to my professional portfolio, where you can explore my projects and gain insight into my technical capabilities.",
        work: "Professional Experience & Projects",
        proficiencies: "Technical Proficiencies",
        certifications: "Professional Certifications",
        artwork: "My Creative Projects",
        aboutMe: "About Me",
        contact: "Connect With Me",
    },
    projects: [
        {
            name: 'Senior Software Engineer - Coforge',
            date: 'December 2024 - Present',
            description: [
                `Collaborated with cross-functional teams to identify and fix high-priority bugs across core platform modules, improving system stability and reducing user and client-reported issues.`,
                `Led the development and implementation of a GDPR-compliant cookie consent feature across the website, enhancing privacy compliance and user transparency.`,
                `Gained expertise in the Travel industry and Global Distribution Systems (GDS).`
            ],
            stack: ['Java', 'Spring Boot', 'Microservices', 'GDPR Compliance', 'EmberJS', 'JS']
        },
        {
            name: 'Software Engineering Analyst - Accenture',
            date: 'August 2021 - December 2024',
            description: [
                `Member of the payment platform development team, responsible for contributing to various aspects of development, including designing, programming, deploying, and maintaining cloud-hosted Spring Boot microservices and React applications for the organization.`,
                `Was part of a team that successfully upgraded the entire platform to Spring Boot 3 and Java 17, resulting in a performance improvement of approximately 8%.`,
                `Following that, worked on migrating and modernizing legacy Angular applications to React JS and expanded my knowledge in frontend development.`,
                `Developed a foundational understanding of Azure cloud services, Git, GitHub, Docker, Splunk and Dynatrace through regular hands-on experience in my daily work.`,
                `Gained expertise in Credit card and ACH transactions.`,
                `Worked in Scrum and Kanban Agile environments, with experience in Jira and Confluence.`
            ],
            stack: ['Spring Boot', 'React', 'Java', 'TypeScript', 'Azure', 'Git', 'Docker', 'Splunk', 'Dynatrace', 'Jira', 'Confluence', 'Angular', 'postgresql', 'CosmosDB for mongo', 'Next.JS', 'JS']
        },
        {
            name: 'COVID-19 Chatbot',
            date: 'October 2020 - April 2021',
            description: [
                `Developed a COVID-19 chatbot as a college project to provide users with informative statistics and real-time information regarding the pandemic.`,
                `Utilized Python's advanced analytics and Natural Language Processing (NLP) techniques to successfully achieve the project's objectives.`,
                `Overcame the challenge of limited datasets through the implementation of a sophisticated web-scraper to gather relevant data.`,
                `Leveraged the Flask library to create a user-friendly and intuitive frontend, significantly enhancing the chatbot's user experience.`
            ],
            stack: ['Python', 'Flask', 'NLP', 'Machine Learning', 'Web Scraping'],
            githubUrl: 'https://github.com/SubhamAshok/Covid19-Bot'
        }
    ],
    behanceProjects: [
        {
            name: 'Project 1',
            iframe: 'https://www.behance.net/embed/project/167434345?ilo0=1'
        },
        {
            name: 'Project 2',
            iframe: 'https://www.behance.net/embed/project/167434653?ilo0=1'
        },
        {
            name: 'Project 3',
            iframe: 'https://www.behance.net/embed/project/167434855?ilo0=1'
        },
        {
            name: 'Project 4',
            iframe: 'https://www.behance.net/embed/project/167411373?ilo0=1'
        }
    ],
    certifications: [
        {
            name: 'Microsoft Certified: Azure Fundamentals AZ-900',
            issuer: 'Microsoft',
            date: 'March 2024',
            link: 'https://learn.microsoft.com/api/credentials/share/en-us/AshokSubham-7890/9164ED75331D2EBD?sharingId=7E041018E7BA8BA5'
        },
        {
            name: 'Diploma in IT Architecture',
            issuer: 'CDAC ACTS',
            date: '2020',
            link: 'https://drive.google.com/file/d/1097XcTu8VU3uSfqNRBVWTE8kYSTPxjZ8/view?usp=sharing'
        },
        {
            name: 'Claude Code in Action',
            issuer: 'Anthropic',
            date: 'February 2026',
            link: 'https://verify.skilljar.com/c/oop9tpjnjbpz'
        },
        {
            name: 'Cambridge Business English Preliminary Certification Number: A5023851',
            issuer: 'Cambridge English Assessment',
            date: '2020'
        },
        {
            name: 'Problem Solving (Basic)',
            issuer: 'HackerRank',
            date: 'December 2021',
            link: 'https://www.hackerrank.com/certificates/b41f9cd36a8e'
        },
        {
            name: 'Certified Automation Full-Stack Engineer (Level – Advanced)',
            issuer: 'Accenture',
            date: 'July-2022',
            link: 'https://drive.google.com/file/d/1mdIS06OSg_NxjbDldav8ZXkLrvBzxfMZ/view?usp=sharing'
        }
    ],
    proficiencies: [
        { name: 'Java', src: '/java.png' },
        { name: 'Spring Boot', src: '/spring.png' },
        { name: 'React', src: '/react.png' },
        { name: 'PostgreSQL', src: '/postgres.png' },
        { name: 'Azure', src: '/azure.png' },
        { name: 'Docker', src: '/docker.png' },
        { name: 'Kubernetes', src: '/kubernetes.png' },
        { name: 'Git', src: '/Git.png' },
        { name: 'Next.js', src: '/nextjs.png' },
    ]
    
}
export default constants