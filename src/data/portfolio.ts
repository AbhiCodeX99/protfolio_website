export type TechKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'typescript'
  | 'nodejs'
  | 'expressjs'
  | 'python'
  | 'java'
  | 'mongodb'
  | 'sql'
  | 'database'
  | 'git'
  | 'github'
  | 'docker'
  | 'firebase'
  | 'jsp'
  | 'photoshop'
  | 'illustrator'
  | 'kalilinux'
  | 'word'
  | 'excel'
  | 'vmware'
  | 'chatgpt'
  | 'gemini'
  | 'powerpoint'
  | 'canva';

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    techKey: TechKey;
    subtitle: string;
  }[];
}

export interface FeaturedProject {
  id: string;
  title: string;
  category: 'Full Stack' | 'Frontend' | 'Backend & API' | 'Game Development';
  featured: boolean;
  image: string;
  shortDescription: string;
  detailedDescription: string;
  objective: string;
  features: string[];
  technologies: TechKey[];
  challenges: string;
  solutions: string;
  contribution: string;
  liveUrl: string;
  githubUrl: string;
}

export interface ClientProject {
  id: string;
  title: string;
  category: string;
  clientLabel: string;
  image: string;
  shortDescription: string;
  detailedDescription: string;
  overview: string;
  clientRequirement: string;
  objective: string;
  role: string;
  technologies: TechKey[];
  features: string[];
  challenges: string;
  solution: string;
  delivery: string;
  liveUrl: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  logoInitials: string;
  logoAccent: string;
  role: string;
  duration: string;
  startDate: string;
  endDate: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: TechKey[];
  keyContributions: string[];
  learnings: string[];
}

export interface EducationItem {
  id: string;
  college: string;
  degree: string;
  department: string;
  startYear: string;
  graduationYear: string;
  status: string;
  scoreLabel: string;
  scoreValue: string;
  location: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  shortDescription: string;
  topics: string[];
  iconKey: TechKey;
  image: string;
  credentialUrl: string;
}

/**
- CENTRALIZED PORTFOLIO DATA
- Replace placeholder personal details, links, images, and descriptions here.
 */
export const PORTFOLIO_CONFIG = {
  personal: {
    name: 'Abhishek Patel',
    logo: '/images/logo.png',
    greeting: "Hello, I'm",
    roleTitle: 'Full Stack Developer',
    availabilityLabel: 'BSc Computer Science Student · Open to Internships & Full-Time Roles',
    heroIntro:
      "I enjoy building modern web applications and bringing ideas to life through code. I'm passionate about creating clean, user-friendly experiences, solving problems, and exploring new technologies. I learn by building real projects, taking on challenges, and improving with every step.",
    profileImage: '/images/2.jpeg',
    aboutImage: '/images/Abhi.jpeg',
    resumePath: '/resume.pdf',
    resumeDownloadName: 'Abhishek Patel Resume.pdf',
    email: 'ap2671310@gmail.com',
    phone: '+91 9004187664',
    location: 'Thane, Mumbai, Maharashtra, India',
    mapEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=72.9280%2C19.1680%2C73.0150%2C19.2520&layer=mapnik&marker=19.2183%2C72.9781',
    mapExternalUrl: 'https://www.openstreetmap.org/?mlat=19.2183&mlon=72.9781#map=13/19.2183/72.9781',
  },

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/AbhiCodeX99',
      handle: '@your-username',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abhishek-patel-89998231b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      handle: 'in/your-username',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=yozvbh7',
      handle: '@your-username',
    },
{
      id: 'email',
      label: 'Email',
      url: 'https://mail.google.com/mail/?view=cm&fs=1&to=ap2671310@gmail.com',
      handle: 'ap2671310@gmail.com',
    },
  ],


about: {
  heading: "Building ideas into meaningful digital experiences.",

  shortBio:
    "I'm Abhishek Patel, a B.Sc. Computer Science student with a strong interest in full-stack development. I enjoy building modern web applications, turning ideas into practical solutions, and creating clean, user-friendly experiences.",

  extendedBio: [
    "I'm focused on strengthening my frontend and backend development skills through hands-on projects and continuous learning. I enjoy solving problems, exploring new technologies, and understanding how different tools work together to create functional and reliable applications.",

    "Alongside full-stack development, I'm also exploring Python, Data Analytics, and Artificial Intelligence to broaden my technical knowledge and discover new possibilities in technology.",

    "I believe in learning by building, taking on new challenges, and improving with every project. My goal is to grow as a developer and create meaningful, efficient, and user-focused digital solutions.",
  ],
    highlights: [
      { label: "Academic Status", value: "B.Sc. Computer Science student" },
      { label: "Client Deliveries", value: "5 Completed Projects" },
      { label: "Industry Experience", value: "3 Completed Internships" },
      { label: "Core Focus", value: "TypeScript · React · Node.js" },
    ],
    interests: [
      "Software Development & Problem Solving",
      "Artificial Intelligence & Generative AI",
      "Data Analytics & Visualization",
      "Graphic Design & Creative Content",
    ],
  },

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend',
      description: 'Building responsive, user-friendly interfaces with clean components, accessible design, and modern frontend practices.',
      items: [
        { name: 'HTML5', techKey: 'html5', subtitle: 'Semantic HTML & Web Accessibility.' },
        { name: 'CSS3', techKey: 'css3', subtitle: 'Grid, Flexbox & Responsive Layouts.' },
        { name: 'JavaScript', techKey: 'javascript', subtitle: 'ES6+, Asynchronous Programming & DOM Manipulation.' },
        { name: 'React', techKey: 'react', subtitle: 'Hooks, State Management & Reusable UI Components.' },
        { name: 'Next.js', techKey: 'nextjs', subtitle: 'App Router, Server-Side Rendering & Routing.' },
        { name: 'Tailwind CSS', techKey: 'tailwind', subtitle: 'Utility-First Styling & Responsive Design.' },
        { name: 'TypeScript', techKey: 'typescript', subtitle: 'Static Typing & Type-Safe Development.' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      description: 'Building server-side functionality, developing REST APIs, and implementing application logic.',
      items: [
        { name: 'Node.js', techKey: 'nodejs', subtitle: 'Event-Driven Runtime & Server-Side Development.' },
        { name: 'Express.js', techKey: 'expressjs', subtitle: 'REST APIs & Middleware.' },
        { name: 'Python', techKey: 'python', subtitle: 'Scripting, API Development & Automation.' },
        { name: 'Java', techKey: 'java', subtitle: 'Object-Oriented Programming & Backend Fundamentals.' },
        { name: 'Firebase', techKey: 'firebase', subtitle: 'Backend-as-a-Service (BaaS), Authentication & Cloud Firestore.' },

      ],
    },
    {
      id: 'database',
      title: 'Database',
      description: 'Working with relational and document databases, data modeling, and efficient queries.',
      items: [
        { name: 'MongoDB', techKey: 'mongodb', subtitle: 'Document-Based Data Modeling & Aggregation.' },
        { name: 'SQL', techKey: 'sql', subtitle: 'Queries, Joins & Transactions.' },
        { name: 'Database Management', techKey: 'database', subtitle: 'Normalization, ACID Properties & Backups.' },
{ name: 'MySQL', techKey: 'mysql', subtitle: 'Relational Database Management & SQL Queries.' },

      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Using development tools for version control, collaboration, and containerized application environments.',
      items: [
        { name: 'Git', techKey: 'git', subtitle: 'Version Control, Branching & Merging.' },
        { name: 'GitHub', techKey: 'github', subtitle: 'Repository Management & Collaboration.' },
        { name: 'Docker', techKey: 'docker', subtitle: 'Containerization & Docker Compose.' },
 { name: 'Jupyter Notebook', techKey: 'jupyter', subtitle: 'Interactive Python Development & Data Exploration.' },
        { name: 'Google Colab', techKey: 'colab', subtitle: 'Cloud-Based Python Development & Notebook Execution.' },

      ],
    },
    {
      id: 'design',
      title: 'Design & Creative Tools',
      description: 'Creating visual assets, brand graphics, and UI designs for digital experiences.',
      items: [
        { name: 'Adobe Photoshop', techKey: 'photoshop', subtitle: 'Image Editing & UI Mockups.' },
        { name: 'Adobe Illustrator', techKey: 'illustrator', subtitle: 'Vector Graphics, Logo & Icon Design.' },
        { name: 'Canva', techKey: 'canva', subtitle: 'Presentations & Visual Content Creation.' },
      ],
    },
  ] as SkillCategory[],

  featuredProjects: [
    {
id: 'proj-1',
      title: 'Flipkart E-Commerce Website',
      category: 'Full Stack',
      featured: false,
      image: '/images/15.png',
      shortDescription:
        'Developed an e-commerce website inspired by Flipkart, featuring a clean interface and easy navigation. The project allows users to explore products, search for items, view product details, and manage their shopping cart through interactive features.',
      detailedDescription:
        'The objective of this project was to build an online shopping website that provides a simple and smooth shopping experience. I developed the website with a focus on clean design, easy navigation, and useful shopping features. It allows users to browse different products, search for items, and manage their cart easily.',
      objective:
        'Through this project, I gained practical experience in frontend development and learned how to build interactive web applications.',
      features: [
        'Browse different product categories with images, names, and prices.',
        'Easily find products using search and category filters.',
        'Add, remove, and manage products with quantity updates.',
        'Enjoy a smooth shopping experience across desktop, tablet, and mobile devices.',
      ],
      technologies: ['html5', 'css3', 'tailwind', 'javascript', 'sql'],
      challenges:
        'Creating a user-friendly shopping interface and implementing product search, filtering, and cart functionality while maintaining a responsive design.',
      solutions:
        'Built interactive features and organized product sections with a clean layout, ensuring smooth navigation and a consistent experience across different screen sizes.',
      contribution:
        'Designed the database schema, built REST API endpoints, and engineered the full React/TypeScript frontend.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-2',
      title: 'Fireboy & Watergirl Game',
      category: 'Game Development',
      featured: false,
      image: '/images/14.png',
      shortDescription:
        'Developed an interactive Fireboy and Watergirl game where players control two characters to solve puzzles, avoid obstacles, and reach the destination. The game focuses on teamwork, logical thinking, and interactive gameplay.',
      detailedDescription:
        'The objective of this project was to develop an interactive two-player puzzle game that provides an enjoyable gaming experience. Players control Fireboy and Watergirl, each having different abilities and environmental limitations. The game challenges players to solve puzzles, overcome obstacles, and work together to complete levels.',
      objective:
        'Through this project, I gained experience in game logic, component development, and interactive user interfaces.',
      features: [
        'Control Fireboy and Watergirl independently.',
        'Fireboy can move through fire, while Watergirl can move through water.',
        'Implemented character movement using keyboard controls.',
        'Added obstacles and challenges that require teamwork to complete.',
      ],
      technologies: ['react', 'nextjs', 'tailwind', 'expressjs', 'python'],
      challenges:
        'Managing two-player controls, implementing character movements, detecting collisions, and designing game logic while maintaining smooth gameplay.',
      solutions:
        'Implemented separate character controls, movement logic, and collision detection to create interactive gameplay with smooth character movements and puzzle mechanics.',
      contribution:
        'Built the storefront UI, cart state manager, Express API routes, and MongoDB schema models.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-3',
      title: 'Company AI Chatbot',
      category: 'Backend & API',
      featured: false,
      image: '/images/11.png',
      shortDescription:
        'Developed a company-based chatbot that allows users to upload documents such as Excel files and other company records. The chatbot helps users find employee information, search company details, and get relevant answers through a simple chat interface.',
      detailedDescription:
        'The objective of this project was to build a smart company chatbot that makes accessing company information easier and faster. Users can upload Excel files and other documents containing company or employee data and interact with the chatbot to find specific information.',
      objective:
        'It helps users search employee details, retrieve relevant records, and get answers without manually checking multiple files. The project focuses on simplifying document management and improving access to company information.',
      features: [
        'Upload Excel files and other supported company documents.',
        'Find employee details using simple chat queries.',
        'Ask questions and get answers based on uploaded company data.',
        'Retrieve relevant information from uploaded files.',
      ],
      technologies: ['typescript', 'react', 'nodejs', 'firebase', 'nextjs', 'python'],
      challenges:
        'Handling different document formats, extracting useful information, connecting uploaded data with the chatbot, and providing accurate answers to user queries.',
      solutions:
        'Implemented document upload and data processing features with backend APIs to retrieve relevant information and display results through an interactive chatbot interface.',
      contribution:
        'Authored the Dockerfiles, webhook ingestion API, and interactive pipeline dashboard.',
      liveUrl: 'https://example.com/demo-devops-console',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-4',
      title: '3D Earth Animation Website',
      category: 'Frontend',
      featured: false,
      image: '/images/17.png',
      shortDescription:
        'Developed a modern and visually attractive landing page featuring an interactive 3D Earth animation. The website focuses on creating an engaging first impression through smooth animations, a clean layout, and a modern design.',
      detailedDescription:
        'The main objective of this project was to create a modern website landing page with an attractive 3D Earth animation. I focused on designing a visually appealing homepage with a clean layout, smooth transitions, and interactive elements. The animated globe gives the website a unique and engaging appearance.',
      objective:
        'The project helped me improve my frontend development skills and understand how to build modern web interfaces with 3D visual elements.',
      features: [
        'Added an animated 3D Earth as the main visual element.',
        'Designed an attractive homepage with a clean and professional layout.',
        'Added smooth transitions and interactive visual effects.',
        'Optimized the layout for desktop, tablet, and mobile devices.',
      ],
      technologies: ['react', 'typescript', 'tailwind', 'nodejs', 'nextjs'],
      challenges:
        'Creating a smooth 3D Earth animation, maintaining good visual quality, and ensuring the landing page works properly across different screen sizes.',
      solutions:
        'Integrated 3D animation into the landing page and used responsive layouts, reusable components, and optimized styling to create a smooth user experience.',
      contribution:
        'Developed the frontend budgeting views, calculation utilities, and MongoDB backend.',
      liveUrl: 'https://example.com/demo-finance-tracker',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-5',
      title: 'Inertia – Personal AI Assistant',
      category: 'Backend & API',
      featured: false,
      image: '/images/19.png',
      shortDescription:
        'Developed a personal AI assistant named Inertia that helps users interact with AI through a simple and user-friendly interface. It uses API integration to process user queries and provide intelligent responses.',
      detailedDescription:
        'The main objective of this project was to create a personal AI assistant that can understand user queries and provide helpful responses. I developed Inertia with a clean interface and connected it with AI APIs to make conversations more interactive. The assistant is designed to make everyday tasks and information searching easier through simple text-based interactions.',
      objective:
        'This project helped me understand API integration, backend logic, and how AI-powered applications work.',
      features: [
        'Interact with Inertia through a simple chat interface.',
        'Get AI-generated answers to user queries.',
        'Connected AI services to process and respond to requests.',
        'Created a clean and user-friendly interface for smooth interaction.',
      ],
      technologies: ['html5', 'css3', 'javascript', 'python'],
      challenges:
        'Integrating AI APIs, handling user queries, managing API responses, and connecting the frontend with Python-based backend functionality.',
      solutions:
        'Used API integration and Python logic to process user requests, handle responses, and connect the AI functionality with an interactive frontend interface.',
      contribution:
        'Built the Next.js board UI, state synchronization layer, and relational SQL schema.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-6',
      title: 'TimeSphere – World Clock Website',
      category: 'Backend & API',
      featured: false,
      image: '/images/16.png',
      shortDescription:
        'Developed a world clock website named TimeSphere that allows users to view the current time of different countries and cities in one place. The website provides a simple interface to check and compare time zones around the world.',
      detailedDescription:
        'The main objective of this project was to create a world clock platform that makes checking international time easier. TimeSphere allows users to view the current time of multiple countries and cities from a single dashboard. The website is designed with a clean interface and an easy navigation system to provide a better user experience.',
      objective:
        ' It helps users compare different time zones and stay updated with international timings. Through this project, I improved my skills in frontend development, time zone handling, and building dynamic web applications.',
      features: [
        'View current times of different countries and cities.',
        'Display multiple international time zones in one place.',
        'Automatically update clocks in real time.',
        'Designed a responsive and user-friendly interface.',
      ],
      technologies: ['react', 'typescript', 'nodejs', 'expressjs'],
      challenges:
        'Handling different country time zones, displaying accurate live times, and keeping the clock updates synchronized across multiple locations.',
      solutions:
        'Implemented dynamic time zone handling and automatic time updates to display accurate local times for different countries and cities.',
      contribution:
        'Engineered the request builder interface and backend proxy validation service.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-7',
      title: 'ParkPulse – Smart Parking Management System',
      category: 'Backend & API',
      featured: false,
      image: '/images/13.png',
      shortDescription:
        'Developed a Smart Parking Management System named ParkPulse to manage parking spaces efficiently. The system provides separate access for Admin and Users, allowing users to check parking slot availability and admins to manage parking spaces and records.',
      detailedDescription:
        'The main objective of this project was to develop a smart parking management system that makes parking operations easier and more organized. ParkPulse provides separate dashboards for Admin and Users to manage and access parking-related information. Users can check available parking slots and view parking details, while admins can manage parking spaces, user records, and parking information.',
      objective:
        'The system aims to reduce manual work and make parking management more efficient. Through this project, I improved my understanding of application development, database management, and user authentication.',
      features: [
        'Manage parking slots, user details, and parking records.',
        'Access parking information and check available slots.',
        'Access parking information and check available slots.',
        'Store and manage user and parking details efficiently.',
      ],
      technologies: ['html5', 'css3', 'jsp', 'java', 'mysql' ],
      challenges:
        'Managing separate Admin and User access, maintaining parking slot availability, and storing parking and user records accurately in the database.',
      solutions:
        'Implemented role-based access, database connectivity, and parking management functionality to maintain organized records and provide a smooth user experience.',
      contribution:
        'Created the entire UI architecture, responsive layouts, and interactive tracker state.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
    {
      id: 'proj-8',
      title: 'Smart Campus – Event & Attendance Tracking System',
      category: 'Full Stack',
      featured: false,
      image: '/images/18.png',
      shortDescription:
        'Developed a Smart Campus Event & Attendance Tracking System to manage college events and track student attendance digitally. The system provides separate Admin and User access, making it easier to organize events, manage registrations, and maintain attendance records.',
      detailedDescription:
        'The main objective of this project was to develop a digital platform for managing campus events and student attendance in one place. The system provides separate dashboards for Admin and Users to handle event-related activities. Admins can create and manage events, view student registrations, and maintain attendance records, while users can explore events and check their participation details.',
      objective:
        'It also supports Excel data handling to make attendance records easier to manage. The project helped me improve my skills in database management, data handling, and developing web-based applications.',
      features: [
        'Create, update, and manage campus events and attendance records.',
        'View upcoming events and access personal event details.',
        'Manage event information, registrations, and participation.',
        'Maintain and track student attendance records with Excel data support.',
      ],
      technologies: ['html5', 'css3', 'javascript', 'python', 'mysql'],
      challenges:
        'Managing event registrations, maintaining accurate attendance records, handling Excel data, and providing separate access for Admin and Users.',
      solutions:
        'Implemented role-based access, MySQL database connectivity, and Python-based Excel data handling to manage event details and attendance records efficiently.',
      contribution:
        'Designed the relational database schema, conflict-checking logic, and booking UI.',
      githubUrl: 'https://github.com/AbhiCodeX99',
    },
  ] as FeaturedProject[],

  clientProjects: [
    {
      id: 'client-1',
      title: 'PILLAI PRISM 2026 – International Conference Website',
      clientLabel: 'Client Delivery · Conference Website',
      image: '/images/21.png',
      shortDescription:
        'Developed and delivered a complete conference website for Pillai University, Navi Mumbai, for PRISM 2026 – International Conference. The website includes conference information, research paper submission, online registration, Razorpay payment integration, and contact functionality.',
      detailedDescription:
        'The client required a complete, responsive conference website to showcase event information, accept research paper submissions, and manage participant registrations. The website also needed Razorpay payment integration and email functionality for communication.',
      overview:
        "PILLAI PRISM 2026 is an International Interdisciplinary Conference organized by Pillai University, Navi Mumbai. The client required a dedicated website to share conference information, accept research paper submissions, manage participant registrations, and provide an online payment facility.",
      clientRequirement:
        'The client required a complete, responsive conference website to showcase event information, accept research paper submissions, and manage participant registrations. The website also needed Razorpay payment integration and email functionality for communication.',
      objective:
        'The objective was to develop a complete online platform for PILLAI PRISM 2026, making conference information, research submissions, and participant registration easily accessible. The focus was on delivering a user-friendly website with smooth navigation, reliable payment functionality, and an organized registration process.',
      role: 'Lead Full Stack Developer',
      technologies: ['react', 'nextjs', 'typescript', 'tailwind', 'nodejs'],
      features: [
        'Dedicated sections for conference details, themes, schedules, and important announcements.',
        'Online submission forms to collect research papers and participant information.',
        'Online payment facility for registration fees.',
        'Contact forms and email communication for participant inquiries.',
      ],
      challenges:
        'Integrating research submission and registration forms, managing user-submitted data, implementing Razorpay payments, and connecting email functionality while maintaining a smooth website experience.',
      solution:
        'Developed backend APIs for form handling and data management, integrated Razorpay for online payments, and implemented email functionality to support communication and improve the overall registration process.',
      delivery:
        "Successfully developed and delivered the complete conference website according to the client's requirements. Implemented the required features, connected frontend and backend functionality, and integrated online payment and contact facilities.",
      liveUrl: 'https://pillai-prism-2026-international-int-azure.vercel.app/',
    },
    {
      id: 'client-2',
      title: 'Hotel Satvika – Restaurant Website',
      clientLabel: 'Client Delivery · Restaurant Website',
      image: '/images/24.png',
      shortDescription:
        'Developed a modern and responsive restaurant website for Hotel Satvika to showcase its food menu, restaurant information, and services. The website provides visitors with an easy way to explore the restaurant, view food items, and find contact and location details.',
      detailedDescription:
        'A clean appointment booking platform reducing phone scheduling overhead by letting visitors pick doctors, available time slots, and visit types online.',
      overview:
        "Hotel Satvika is a restaurant website project focused on presenting the restaurant's identity, food offerings, and services through an online platform. The website helps customers explore restaurant information and connect with the restaurant easily.",
      clientRequirement:
        'The client required a professional restaurant website to display food menus, restaurant details, images, and contact information. The website needed an attractive design, easy navigation, and mobile-friendly layouts to help customers access information conveniently.',
      objective:
        'The objective was to create a modern online presence for Hotel Satvika through a responsive restaurant website. The focus was on showcasing food offerings, presenting restaurant information clearly, and making it easier for customers to explore the restaurant and get in touch.',
      role: 'Full Stack Developer',
      technologies: ['react', 'typescript', 'tailwind', 'expressjs', 'nodejs', 'mysql'],
      features: [
        'Attractive landing page showcasing the restaurant and its offerings.',
        'Organized food menu with images, names, and pricing.',
        'Contact information and customer inquiry options.',
        'Optimized layout for mobile, tablet, and desktop devices.',
      ],
      challenges:
        'Designing an attractive restaurant interface, organizing menu information, and maintaining a responsive layout while ensuring smooth navigation.',
      solution:
        'Created reusable website sections, structured restaurant content, and implemented responsive styling to provide a clean design and consistent browsing experience.',
      delivery:
        'Developed and delivered a restaurant website with a user-friendly interface, organized content sections, and responsive layouts to provide a smooth browsing experience.',
    },
    {
      id: 'client-3',
      title: 'Kolkata Roll – Restaurant Website',
      clientLabel: 'Client Delivery · Restaurant Website',
      image:  '/images/22.jpeg',
      shortDescription:
        'Developed a modern and responsive restaurant website for Kolkata Roll, showcasing its food menu, special rolls, restaurant information, and services. The website provides customers with an easy way to explore food options and access restaurant details.',
      detailedDescription:
        'Replaced manual spreadsheet tracking with a unified web portal supporting role-scoped staff access and structured SQL reporting.',
      overview:
        "Kolkata Roll is a restaurant website project designed to present the restaurant's food offerings and establish its online presence. The platform allows customers to explore menu items, discover special rolls, and find restaurant information.",
      clientRequirement:
        'The client required a professional restaurant website to showcase food items, menu details, restaurant information, and contact details. The website needed an attractive design, simple navigation, and responsive layouts for a better customer experience.',
      objective:
        'The objective was to create an engaging online platform for Kolkata Roll to showcase its food offerings and restaurant identity. The focus was on providing a smooth browsing experience, presenting menu information clearly, and making restaurant details easily accessible to customers.',
      role: 'Full Stack Developer',
      technologies: ['react', 'nextjs', 'typescript', 'nodejs', 'sql'],
      features: [
        'Attractive landing page highlighting the restaurant and its special food items.',
        'Organized menu displaying different rolls and food items.',
        'Restaurant contact details and inquiry options.',
        'Compatible with desktop, tablet, and mobile devices.',
      ],
      challenges:
        'Creating an attractive food-focused interface, organizing menu items, and maintaining a consistent responsive layout across different devices.',
      solution:
        'Designed structured menu sections, used appealing food visuals, and implemented responsive layouts to provide a smooth and user-friendly browsing experience.',
      delivery:
        'Successfully developed and delivered a restaurant website with an attractive interface, organized content, and responsive layouts.',
    },
    {
      id: 'client-4',
      title: 'KARS Enterprise – Car Rental Website',
      clientLabel: 'Client Delivery · Car Rental Website',
      image: '/images/25.png',
      shortDescription:
        'Developed a professional and responsive car rental website for KARS Enterprise to showcase available vehicles, rental services, and company information. The website helps customers explore car options and easily connect with the rental service.',
      detailedDescription:
        'A tailored visual showcase emphasizing photography balance, typographic hierarchy, and smooth section transitions for a boutique design practice.',
      overview:
        "KARS Enterprise is a car rental website project designed to establish the company's online presence and showcase its vehicle rental services. The platform allows customers to explore available cars, view vehicle details, and access rental-related information.",
      clientRequirement:
        "The client required a professional website to showcase rental vehicles, display car details, highlight services, and provide contact information. The website needed a clean design, easy navigation, and responsive functionality across different devices.",
      objective:
        'The objective was to develop a user-friendly online platform for KARS Enterprise to present its car rental services and vehicle options. The focus was on creating an attractive interface where customers could explore available vehicles, understand rental services, and easily contact the company for booking inquiries.',
      role: 'Full Stack Developer',
      technologies: ['react', 'nextjs', 'typescript', 'tailwind', 'nodejs', 'mysql'],
      features: [
        "Modern landing page highlighting the company's car rental services.",
        'Displayed available vehicles with images and important details.',
        'Provided contact information and rental inquiry options.',
        'Optimized the website for desktop, tablet, and mobile devices.',
      ],
      challenges:
        'Organizing vehicle information, presenting car listings effectively, and creating a responsive interface while maintaining smooth navigation.',
      solution:
        'Created structured vehicle listing sections, organized car details, and implemented responsive layouts to improve accessibility and provide a smooth browsing experience.',
      delivery:
        'Developed and delivered a car rental website with a modern interface, organized vehicle information, and responsive layouts to provide a smooth browsing experience.',
    },
    {
      id: 'client-5',
      title: 'Urban Company – Service Booking Website',
      clientLabel: 'Client Delivery · Service Booking Website',
      image: '/images/23.png',
      shortDescription:
        'Developed a service-based website inspired by Urban Company, allowing users to explore different home and personal services through a clean and user-friendly interface. The platform focuses on making service discovery and booking easier for customers.',
      detailedDescription:
        'An approachable web platform organizing batch timings, syllabus downloads, and counseling inquiries for prospective students.',
      overview:
        "The project is inspired by Urban Company's home service platform, which connects customers with different professional services. The website provides an organized way to explore available services and access relevant service information.",
      clientRequirement:
        'The main requirement was to create a modern service-based website with different service categories, detailed service information, and an easy-to-use interface. The website also needed responsive layouts and simple navigation for customers.',
      objective:
        'The objective was to develop a user-friendly platform where customers can explore different home and personal care services in one place. The focus was on organizing service categories, presenting service details clearly, and providing a smooth browsing experience across different devices.',
      role: 'Full Stack Developer',
      technologies: ['react', 'nextjs', 'tailwind', 'nodejs', 'mysql'],
      features: [
        'Attractive landing page highlighting available services.',
        'Organized categories for different home and personal services.',
        'Booking interface for customers to request services.',
        'Compatible with desktop, tablet, and mobile devices.',
      ],
      challenges:
        'Organizing multiple service categories, designing a smooth booking flow, and maintaining a consistent responsive interface.',
      solution:
        'Created reusable service sections, structured service information, and implemented responsive layouts to make service discovery and navigation easier.',
      delivery:
        'Developed a service booking website with organized service categories, interactive sections, and a responsive interface for a smooth user experience.',
    },
  ] as ClientProject[],

  experiences: [
{
      id: 'exp-1',
      company: 'Internship Garunacdx',
      logoInitials: '/images/I1.png',
      logoAccent: 'bg-blue-600 text-white',
      role: 'Software Development Intern',
      duration: '1 Months',
      startDate: '17th March 2026',
      endDate: '17th April 2026',
      location: 'Remote',
      summary:
        'Worked as a Software Development Intern at Garunacdx, gaining hands-on experience in web development, building application features, and working with modern technologies. Collaborated on development tasks while improving my coding, debugging, and problem-solving skills.',
      responsibilities: [
        'Developed and improved web application features.',
        'Worked on frontend components and UI functionality.',
        'Assisted with debugging and fixing development issues.',
        'Collaborated on assigned tasks and project requirements.',
      ],
      technologies: ['react', 'typescript', 'tailwind', 'nodejs', 'python', 'expressjs', 'sql'],
      keyContributions: [
        'Contributed to application development by implementing features and improving existing functionality.',
        'Assisted in debugging, testing, and refining application components to improve usability and performance.',
      ],
      learnings: [
        'Gained practical experience in software development and real-world projects.',
        'Improved problem-solving, debugging, teamwork, and coding skills.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Internship International Journal of Pharmaceutical Science and Innovation (IJOPSI)',
      logoInitials: '/images/I2.png',
      logoAccent: 'bg-indigo-600 text-white',
      role: 'Full Stack Developer Intern',
      duration: '1 Months',
      startDate: '27th July 2026',
      endDate: '27th August 2026',
      location: 'Remote',
      summary:
        "Developed and delivered the company's website for IJOPSI, a startup focused on pharmaceutical research and publication. Worked on building the website structure, implementing frontend and backend functionality, and creating a user-friendly platform to support the journal's online presence.",
      responsibilities: [
        "Developed and delivered the company's website based on startup requirements.",
        'Implemented website functionality and integrated frontend with backend services.',
        'Improved website usability and layout across different screen sizes.',
      ],
      technologies: ['nextjs', 'react', 'nodejs', 'tailwind', 'mysql', 'expressjs'],
      keyContributions: [
        'Successfully developed and delivered the website for the startup.',
        'Created a structured platform to showcase journal information and publication details.',
      ],
      learnings: [
        'Gained practical experience in developing and delivering a website for a startup.',
        'Improved full-stack development, project handling, and problem-solving skills.',
      ],
    },
      ] as ExperienceItem[],

  education: [
{
  id: 'edu-10th',
  degree: 'SSC (10th Standard)',
  department: 'Secondary School Certificate',
  college: 'Mithila English High School',
  startYear: '2010',
  graduationYear: '2022',
  status: 'Completed',
  scoreLabel: 'Percentage',
  scoreValue: '80.80%',
  location: 'Thane, Maharashtra, India',
},
{
  id: 'edu-12th',
  degree: 'HSC (12th Standard)',
  department: 'Higher Secondary Certificate',
  college: 'St. Lawrence High School and Jr. College',
  startYear: '2022',
  graduationYear: '2024',
  status: 'Completed',
  scoreLabel: 'Percentage',
  scoreValue: '65.17%',
  location: 'Thane, Maharashtra, India',
},
{
  id: 'edu-1',
  college: 'Pillai College Of Arts Commerce And Science',
  degree: 'Bachelor of Science in Computer Science (B.Sc. CS)',
  startYear: '2024',
  graduationYear: '2027',
  status: 'Final-Year Student',
  scoreLabel: 'CGPA',
  scoreValue: '9.50 / 10.0',
  location: 'New Panvel / Navi Mumbai, Maharashtra, India',
},
  ] as EducationItem[],

  certificates: [
    {
      id: 'cert-1',
      title: 'Data Science and Analytics',
      issuer: 'Quantam Learning',
      date: '2025',
      shortDescription:
        'Completed a certification in Data Science and Analytics, gaining knowledge of data analysis, data processing, and analytical techniques to extract meaningful insights from data.',
      topics: ['jupyter', 'colab', 'python'],
      iconKey: 'colab',
      image: '/images/q1.png',
    },
    {
      id: 'cert-2',
      title: 'Cyber Security and Ethical Hacking ',
      issuer: 'Quantam Learning',
      date: '2024',
      shortDescription:
        'Completed a certification in Cyber Security and Ethical Hacking, learning about cybersecurity fundamentals, security practices, vulnerabilities, and ethical hacking techniques.',
      topics: ['kalilinux', 'vmware'],
      iconKey: 'colab',
      image: '/images/q2.png',
    },
    {
      id: 'cert-3',
      title: 'MS Office Using AI: Productivity & Intelligence in Action',
      issuer: 'Quantam Learning',
      date: '2025',
      shortDescription:
        'Completed a certification in MS Office Using AI, learning to leverage AI-powered tools to improve productivity, automate tasks, and work more efficiently with Microsoft Office applications.',
      topics: ['word', 'excel', 'powerpoint'],
      iconKey: 'colab',
      image: '/images/q3.png',
    },
    {
      id: 'cert-4',
      title: 'Digital 101 Journey',
      issuer: 'Quantam Learning',
      date: '2025',
      shortDescription:
        'Completed a certification in Digital 101 Journey, gaining foundational knowledge of digital technologies, online tools, digital communication, and essential digital skills.',
      topics: ['word', 'excel', 'powerpoint'],
      iconKey: 'colab',
      image: '/images/q4.png',
    },

{
      id: 'cert-5',
      title: 'Generative Ai Content Creation',
      issuer: 'Quantam Learning',
      date: '2024',
      shortDescription:
        'Completed a certification in Generative AI Content Creation, learning to use AI-powered tools to generate text, images, and creative content for various purposes.',
      topics: ['canva', 'chatgpt','gemini'],
      iconKey: 'colab',
      image: '/images/q5.png',
    },

    {
      id: 'cert-6',
      title: 'GitHub from Scratch',
      issuer: 'Pillai College Of Arts Commerce And Science',
      date: '2026',
      shortDescription:
        'Completed a certification in GitHub from Scratch, learning the fundamentals of Git and GitHub, including repository creation, version control, commits, branching, and collaborative development.',
      topics: ['git', 'github'],
      iconKey: 'colab',
      image: '/images/q6.png',
    },
  ] as CertificateItem[],
};
