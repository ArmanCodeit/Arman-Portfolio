import { IProject } from '@/types';

export const GENERAL_INFO = {
    email: 'armansingh7856@gmail.com',

    emailSubject: "Let's collaborate on a project",
    emailBody: 'Hi Arman, I am reaching out to you because...',

    oldPortfolio: '',
    upworkProfile: 'https://linkedin.com/in/arman7477', // Fallback for Hire Me button
};

export const SOCIAL_LINKS = [
    { name: 'github', url: 'https://github.com/ArmanCodeit' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/arman7477' },
];

export const MY_STACK = {
    frontend: [
        {
            name: 'JavaScript',
            icon: '/logo/js.png',
        },
        {
            name: 'React.js',
            icon: '/logo/react.png',
        },
        {
            name: 'Three.js',
            icon: '/logo/react.png', // Fallback icon
        },
        {
            name: 'HTML/CSS',
            icon: '/logo/ts.png', // Fallback icon
        },
        {
            name: 'Bootstrap',
            icon: '/logo/bootstrap.svg',
        },
    ],
    backend: [
        {
            name: 'Node.js',
            icon: '/logo/node.png',
        },
        {
            name: 'Express.js',
            icon: '/logo/express.png',
        },
        {
            name: 'C++',
            icon: '/logo/nest.svg', // Fallback icon
        },
        {
            name: 'Python',
            icon: '/logo/python.png', // Fallback icon
        },
        {
            name: 'Java',
            icon: '/logo/js.png', // Fallback icon
        },
    ],
    database: [
        {
            name: 'MySQL',
            icon: '/logo/mysql.svg',
        },
        {
            name: 'MongoDB',
            icon: '/logo/mongodb.svg',
        },
        {
            name: 'Mongoose',
            icon: '/logo/mongodb.svg', // Fallback
        },
    ],
    tools: [
        {
            name: 'Git',
            icon: '/logo/git.png',
        },
        {
            name: 'GitHub',
            icon: '/logo/github.png', // Assuming exists, otherwise broken but better than missing
        },
        {
            name: 'Docker',
            icon: '/logo/docker.svg',
        },
        {
            name: 'Postman',
            icon: '/logo/aws.png', // Fallback
        },
    ],
};

export const PROJECTS: IProject[] = [
    {
        title: 'Kochi Metro Rail Digital Management System',
        slug: 'kochi-metro',
        liveUrl: '#',
        year: 2026,
        description: `
      Built a full-stack metro platform managing 20 stations and enabling real-time fare calculation.
      <br/> <br/>
      Integrated JWT-based authentication and RBAC for 3 distinct user roles, securing 10+ protected endpoints and eliminating unauthorized access to admin features.
      Optimized system reliability by implementing structured News Management CRUD APIs with priority tagging and user-level tracking.
      `,
        role: `Full-Stack Developer`,
        techStack: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'Mongoose',
            'JWT',
            'React.js'
        ],
        thumbnail: '/projects/thumbnail/kochi-metro.png', // Placeholder
        longThumbnail: '/projects/long/kochi-metro.png', // Placeholder
        images: [],
    },
    {
        title: 'Portfolio Generator Web App',
        slug: 'portfolio-generator',
        techStack: [
            'HTML',
            'CSS',
            'JavaScript',
            'Vercel',
            'Docker',
        ],
        thumbnail: '/projects/thumbnail/resume-roaster.jpg', // Placeholder
        longThumbnail: '/projects/long/resume-roaster.jpg', // Placeholder
        images: [],
        liveUrl: '#',
        year: 2026,
        description: `
        Built a dynamic web application that generates professional portfolios from user-provided data.
        Implemented real-time DOM manipulation for instant live preview, with structured sections for skills, projects, and personal details.
        Containerized the application using Docker for consistent cross-environment deployment and scalability. Deployed on Vercel.
        `,
        role: `Full Stack Developer`,
    },
    {
        title: 'Environmental Impact Tracker',
        slug: 'environmental-impact',
        techStack: [
            'HTML',
            'CSS',
            'JavaScript',
            'JSON',
            'AJAX',
        ],
        thumbnail: '/projects/thumbnail/property-pro.jpg', // Placeholder
        longThumbnail: '/projects/long/property-pro.jpg', // Placeholder
        images: [],
        liveUrl: '#',
        year: 2025,
        description:
            'Built a web application to track environmental impact and provide real-time ecological insights using interactive dashboards. Integrated an OpenAI-powered chatbot and designed a responsive, user-friendly UI/UX using modern web technologies. Built interactive data visualization dashboards displaying carbon footprint and energy metrics using Chart.js.',
        role: `Full Stack Developer`,
    },
];

export const MY_EXPERIENCE = [
    {
        title: 'B.Tech - Computer Science and Engineering',
        company: 'Lovely Professional University (CGPA: 8.19)',
        duration: 'Aug 2023 - Present',
    },
    {
        title: 'DSA with C++ (Skill Development)',
        company: 'LPU',
        duration: 'Jun 2025 - Jul 2025',
    },
    {
        title: 'Intermediate (12th)',
        company: 'G.A.V Public School',
        duration: 'Aug 2021 - Mar 2022',
    },
    {
        title: 'Matriculation (10th)',
        company: 'G.A.V Public School',
        duration: 'Apr 2019 - Mar 2020',
    },
];
