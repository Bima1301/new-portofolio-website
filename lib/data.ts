import React from "react";
import firstPorto from "@/public/porto/firstPorto.png";
import girimulyo from "@/public/porto/girimulyo.png";
import ciamis from "@/public/porto/ciamis.png";
import maryana from "@/public/porto/maryana.png";
import tesSuit from "@/public/porto/tesSuit.png";
import bimsNews from "@/public/porto/bimsNews.png";
import secondPorto from "@/public/porto/secondPorto.png";
import tlogo from "@/public/porto/tlogo.png";
import metamata from "@/public/porto/metamata.png";
import subud from "@/public/porto/subud.png";
import wbTodo from "@/public/porto/wb-todo.png";
import nodewave from "@/public/porto/nodewave.png";
import ajisaka from "@/public/porto/ajisaka.png";
import ikhwanrinaldi from "@/public/porto/ikhwanrinaldi.png";
import bdkMedan from "@/public/porto/bdk-medan.png";
import asbab from "@/public/porto/asbab.png";
import solmate from "@/public/porto/solmate.png";
import neuroPerson from "@/public/porto/neuroPerson.jpeg";
import rdhn from "@/public/porto/rdhn.png";
import OurMoney from "@/public/porto/ourMoney.png";
import nayanika from "@/public/porto/nayanika.png";
import paymentProxy from "@/public/porto/paymentProxy.png";
import {
  FiBriefcase,
  FiCalendar,
  FiCode,
  FiCreditCard,
  FiDatabase,
  FiGlobe,
  FiHome,
  FiLayers,
  FiMonitor,
  FiPackage,
} from "react-icons/fi";
import { title } from "process";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experiences",
    hash: "#experiences",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Community Service Program (FS Developer)",
    location: "Malang, Indonesia",
    icon: React.createElement(FiHome),
    date: "July 2022 - August 2022",
    details: [
      'Collaborated with the village secretary to gather website requirements',
      'Crafted a wireframe as a visual guide',
      'Implemented the system over a span of 3 weeks',
      'Translated designs and wireframes into a functional website code',
      'Utilized the Laravel framework for the Back-End',
      'Enriched the Front-End with libraries like SwiperJS and AOS',
      'Undertook debugging tasks',
      'Ensured the hosting of the website with a reputable hosting service'
    ]
  },
  {
    title: "Meta Mata Indonesia Intership (FS Developer)",
    location: "Jakarta, Indonesia",
    icon: React.createElement(FiCalendar),
    date: "November 2022 - January 2023",
    details: [
      'Translated website designs into code',
      'Developed both the back-end and front-end using the Laravel framework',
      'Utilized ReactJs for front-end development',
      'Ensured optimal mobile accessibility',
      'Created an Entity-Relationship Diagram (ERD)',
      'Processed and analyzed the database',
      'Guaranteed the application\'s responsiveness',
      'Collaborated closely with graphic designers to ensure cohesive web design'
    ]
  },
  {
    title: "Telkomsel (FS Developer)",
    location: "Malang, Indonesia",
    icon: React.createElement(FiPackage),
    date: "December 2022",
    details: [
      'Developed an intuitive and user-friendly inventory management dashboard',
      'Utilized Laravel, Breeze, and MySQL',
      'Designed and implemented an efficient stock management system',
      'Incorporated analysis features and reporting tools',
      'Integrated the inventory administration system with other systems',
      'Implemented robust security measures, including authentication and authorization'
    ]
  },
  {
    title: "PT Arkatama Multi Solusindo (FS Developer Intern)",
    location: "Malang, Indonesia",
    icon: React.createElement(FiCode),
    date: "February 2023 - June 2023",
    details: [
      'Developed and maintained full-stack web applications using the CodeIgniter and Laravel framework',
      'Collaborated closely with the design team',
      'Implemented user interfaces to ensure a seamless user experience',
      'Wrote clean, efficient, and scalable code for both front-end and back-end functionalities',
      'Created and maintained APIs for web applications',
      'Committed to quality through comprehensive testing and debugging',
      'Implemented Role Based Access Control (RBAC) as a security feature of the application',
      'Working with Git for version control and collaboration with other developers',
    ]
  },
  {
    title: "Meta Mata Indonesia (FS Developer)",
    location: "Jakarta, Indonesia",
    icon: React.createElement(FiDatabase),
    date: "January 2023 - October 2023 (Part Time)",
    details: [
      'Specialized in full-stack web application development utilizing Laravel, React, and MySQL',
      'Crafted responsive and appealing user interfaces using React',
      'Incorporated UI/UX design principles',
      'Created and managed MySQL databases to efficiently store and handle web application data',
      'Seamlessly integrated complex business logic',
      'Ensured application security through Laravel\'s security features',
      'Oversaw the maintenance and enhancement of existing web applications',
      'Actively engaged in debugging and issue resolution',
      'Using GitFlow for version control and collaboration with other developers',
    ]
  },
  {
    title: "PT Jogiia Digital Indotech (FE Developer)",
    location: "Yogyakarta, Indonesia",
    icon: React.createElement(FiLayers),
    date: "October 2024 - February 2025",
    details: [
      'Integrated APIs and third-party libraries, utilizing tRPC for seamless backend communication',
      'Utilized Zod for schema validation and React Hook Form for efficient form handling',
      'Leveraged React Query for efficient data fetching, caching, and state management',
      'Actively engaged in debugging and resolving issues to ensure optimal performance'
    ]
  },
  {
    title: "PT Arkatama Multi Solusindo (FS Developer)",
    location: "Malang, Indonesia",
    icon: React.createElement(FiMonitor),
    date: "February 2025 - February 2026",
    details: [
      "Developed full-stack web applications using Laravel for the backend and ReactJS for the frontend.",
      "Focused on frontend development by utilizing TanStack Router for efficient routing management and React Query for effective data retrieval and optimal caching.",
      "Utilized Filament as a modern, user-friendly admin dashboard to efficiently manage backend data and customize the interface to meet internal user requirements.",
      "Implemented caching on the website to boost performance and efficiency. Developed an attractive, eye-catching user interface (UI) using Framer.",
      "Used Postman as an API documentation tool.",
      "Served as a presenter during an industrial visit by delivering an SDLC presentation.",

    ]
  },
  {
    title: "Nodewave (FE Developer)",
    location: "Jakarta, Indonesia",
    icon: React.createElement(FiGlobe),
    date: "October 2023 - May 2026 (Full Time)",
    details: [
      'Developed TypeScript-based websites using the Next.js framework.',
      'Integrated APIs to enhance website functionality and ensure efficient backend communication.',
      'Utilized React Query for data fetching, caching, and efficient application state management, ensuring optimal application performance.',
      'Leveraged Zustand for simpler and more efficient state management, reducing code complexity.',
      'Used ShadCN (Tailwind CSS) and MUI to build customizable and responsive user interfaces, ensuring a better user experience.',
      'Used GitHub version control as a means of collaboration and task distribution in project development.',
      'Wrote clean, neat, and structured code using TypeScript to ensure maintainable code quality.',
      'Developed highly optimized websites, ensuring fast and responsive performance across various devices.',
      'Used Postman to test API endpoints and ensure proper integration.'

    ]
  },
  {
    title: "Akasia (Full Stack Developer)",
    location: "Jakarta, Indonesia",
    icon: React.createElement(FiCreditCard),
    date: "January 2026 - Juli 2026 (Full Time)",
    details: [
      "Built and maintained backend services for payment and lending systems using PHP (Laravel), including integrations with multiple banking partners.",
      "Ensured code quality by writing and adjusting automated tests for every feature or system change in a financial-grade environment.",
      "Optimized background jobs by removing redundant tasks and implementing retry mechanisms with configurable attempts and delay intervals to reduce transaction failures.",
      "Managed ticket workflows end-to-end using Jira and Bitbucket, including defining DoD before implementation to ensure alignment with team leads.",
      "Implemented and maintained automated tests for every feature addition or system adjustment, ensuring code quality and system reliability in a financial-grade environment.",
    ]
  },
  {
    title: "Taiwan Mobile (Software Developer)",
    location: "Taipei City, Taiwan",
    icon: React.createElement(FiBriefcase),
    date: "Agustus 2026 - Present (Full Time)",
    details: [
      "Developed backend services with Go, organizing the codebase with hexagonal architecture to separate core business logic from external adapters.",
      "Built GraphQL schemas and resolvers to expose backend capabilities to client applications.",
      "Developed user-facing features with React and connected them to GraphQL APIs.",
      "Worked across the Go backend and React frontend to deliver features through the GraphQL layer.",
    ]
  },
] as const;

export const projectsData = [
  {
    title: "My First Profile Website",
    description:
      "Simple profile website with html, css & js. Also include some package like AOS, TypeIt, etc",
    tags: ["HTML", "CSS", "SASS", "Javascript", "Bootstrap"],
    imageUrl: firstPorto,
    url: "https://yanuarbima.netlify.app",
    githubUrl: "https://github.com/Bima1301/CV",
  },
  {
    title: "Website Desa Girimulyo",
    description:
      "My first project with Laravel. This website is for my Community Service Program's village. I made it for free.",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "SCSS"],
    imageUrl: girimulyo,
    url: "https://desa-girimulyo.online",
    githubUrl: "https://github.com/Bima1301/desa-girimulyo",

  },
  {
    title: "Simple Company Profile",
    description: "My first project with react. This project is an experiment using React form validation",
    tags: ["ReactJs", "Bootstrap", "SwiperJS"],
    imageUrl: tesSuit,
    url: "https://company-bk2y16wil-bima1301.vercel.app/",
    githubUrl: "https://github.com/Bima1301/tes-suit-copy",
  },
  {
    title: "SIPINTER Ciamis",
    description:
      "This project is for Ciamis competition website terminal. I made it with ReactJS and Bootstrap.",
    tags: ["ReactJs", "SwiperJs", "Bootstrap"],
    imageUrl: ciamis,
    url: "https://sipinterciamis.vercel.app/",
    githubUrl: "https://github.com/mlthada7/sipinterciamis",

  },
  {
    title: "Merchandise Inventory (Maryana)",
    description: "This website project is used to calculate merchandise stock. I made it with Laravel Breeze ",
    tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "SCSS"],
    imageUrl: maryana,
    url: "https://maryana.cloud/",
    githubUrl: "https://github.com/Bima1301/telkomsel-point",

  },
  {
    title: "My Second Profile Website",
    description: "This is my experimental project, make with ReactJs and ThreeJS. This website is deployed on Vercel and hasn't been completed yet",
    tags: ["ReactJs", "ThreeJS", "TailwindCSS", "FramerMotion"],
    imageUrl: secondPorto,
    url: "https://yanuar-bima.vercel.app",
    githubUrl: "https://github.com/Bima1301/my3d-portfolio"
  },
  {
    title: "Bimss News",
    description: "My complex news project with Laravel, ReactJs and TailwindCSS. This project has RBAC and undeployed",
    tags: ["Laravel", "InertiaJS", "DaisyUI", "ReactJs", "TailwindCSS", "RBAC"],
    imageUrl: bimsNews,
    url: "",
    githubUrl: "https://gitlab.com/bima.aji1380/pre-assignment-fe3-arkatama",
  }, {
    title: "Website Desa Tlogo",
    description: "My second project for village website. This project was carried out by a team consisting of 3 people. I was in charge of the FE & BE",
    tags: ["Laravel", "ReactJs", "TailwindCSS", "MySQL", "SwiperJS"],
    imageUrl: tlogo,
    url: "https://tlogo-blitar.desa.id/",
    githubUrl: "https://github.com/Exe-Creative-ID/desa-tlogo"
  },
  {
    title: "Metamata Event Platform (Part Time)",
    description: "This project is a platform for event management. This poject is still in development and I am in charge of the Full Stack",
    tags: ["ReactJs", "Boostrap", "MySQL", "Laravel", "InertiaJS"],
    imageUrl: metamata,
    url: "https://metamata.id/",
    githubUrl: "https://gitlab.com/ahmad.qorthony/metamata"
  },
  {
    title: "Subud Congress Hotel Booking",
    description: "This project is a hotel booking website for the Subud World Congress event. Using NextJs, TailwindCSS, and Ant Design for the Front End.",
    tags: ["NextJs", "Typescript", "TailwindCSS", "Ant Design", "Midtrans", "REST API"],
    imageUrl: subud,
    url: "https://swchotels.com/",
    githubUrl: ""
  },
  {
    title: "To Do List",
    description: "This project is a simple to do list with VueJs and TailwindCSS for the Front End and ExpressJs with Prisma and Supabase for the Back End. This project also has a REST API.",
    tags: ["VueJs", "Typescript", "TailwindCSS", "ExpressJs", "Prisma ORM", "Supabase", "REST API"],
    imageUrl: wbTodo,
    url: "https://wb-todo-app.vercel.app",
    githubUrl: "https://github.com/Bima1301/wb-todo-app"
  },
  {
    title: "Ajisaka UGM",
    description: "This project is a website for the Ajisaka UGM event. Using NextJs, TailwindCSS, and Framer Motion for the Front End.",
    tags: ["NextJs", "Typescript", "TailwindCSS", "Framer Motion"],
    imageUrl: ajisaka,
    url: "https://ajisakaugm.id/",
    githubUrl: ""
  },
  {
    title: "Nodewave Website",
    description: "This project is the company's official website. I made it with NextJs, TailwindCSS, and Framer Motion. This project is still under development and adding backend (Full Stack) using Prisma with Supabase",
    tags: ["NextJs", "Typescript", "TailwindCSS", "Framer Motion", "Prisma ORM", "Supabase"],
    imageUrl: nodewave,
    url: "https://www.nodewave.id",
    githubUrl: ""
  },
  {
    title: "Profile Prof. Ikhwan Rinaldi",
    description: "This project is a profile website for Prof. Ikhwan Rinaldi. I made it with Laravel, ReactJs, TailwindCSS , and Framer Motion. This project has a testimonial and blog feature.",
    tags: ["Laravel", "ReactJs", "TailwindCSS", "Framer Motion", "Aos"],
    imageUrl: ikhwanrinaldi,
    url: "https://ikhwan.cleveragent.site",
    githubUrl: ""
  },
  {
    title: "BDK Medan",
    description: "This project is a booking website for the BDK Medan, focusing on the management of training participants and the booking of halls and dormitories. ",
    tags: ["Laravel", "ReactJs", "TailwindCSS", "Typescript"],
    imageUrl: bdkMedan,
    url: "https://arsik.bdkmedan.site/",
    githubUrl: ""
  },
  {
    title: "Asbab Group",
    description: "This project is a company profile website for the Asbab Group, showcasing their services and facilitating.",
    tags: ["Laravel", "ReactJs", "TailwindCSS", "Framer Motion", "Typescript"],
    imageUrl: asbab,
    url: "https://asbab.cleveragent.site",
    githubUrl: ""
  },
  {
    title: "Solmate - Social Media Platform",
    description: "Full-featured social media app with real-time messaging, infinite scroll, and optimistic updates.",
    tags: ["Next.js 15", "TypeScript", "React Query", "Shadcn UI", "TailwindCSS"],
    imageUrl: solmate,
    url: "https://solmate-lilac.vercel.app/",
    githubUrl: ""
  },
  {
    title: "RDHN Coin & Merchandise",
    description: "Simple Landing page for crypto coin RDHN with mini e-commerce inside.",
    tags: ["Sveltekit", "Xendit", "Vercel"],
    imageUrl: rdhn,
    url: "https://ramadhan-iota.vercel.app/",
    githubUrl: ""
  },
  {
    title: "NeuroPerson",
    description: "AI-enabled HRIS designed to explore how modern web architecture and applied AI can solve real operational problems in HR systems.",
    tags: ["Tanstack Start", "TypeScript", "RAG", "tRPC", "Better Auth", "Local Embeddings"],
    imageUrl: neuroPerson,
    url: "https://neuro-person.vercel.app/",
    githubUrl: "https://github.com/Bima1301/neuro-person"
  },
  {
    title: "Payment Proxy",
    description:
      "Multi-gateway payment webhook aggregator that receives notifications from Midtrans, Xendit, and DOKU, validates signatures at ingress, routes by order_id prefix, and forwards signed payloads to each app's endpoint with HMAC verification.",
    tags: ["Next.js", "Elysia", "PostgreSQL", "Drizzle", "Better Auth", "Midtrans", "Xendit", "DOKU"],
    imageUrl: paymentProxy,
    url: "https://payment-proxy.cleveragent.site/",
    githubUrl: ""
  },
  {
    title: "Our Money",
    description: "Personal finance app designed to help users track daily income and expenses, manage monthly budgets, monitor financial health in real time, and interact with AI for financial insights.",
    tags: ["Bun", "Next JS", "Elysia JS", "AI SDK (Vercel)", "Better Auth"],
    imageUrl: OurMoney,
    url: "https://our-money.cleveragent.site",
    githubUrl: ""
  },
  {
    title: "Nayanika Photography",
    description: "Photography and booking management website for showcasing portfolios, organizing services, handling customer bookings, and providing pricing, FAQs, and order tracking.",
    tags: ["Bun", "Next JS", "Elysia JS", "Better Auth"],
    imageUrl: nayanika,
    url: "https://nayanika.cleveragent.site",
    githubUrl: ""
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "SASS",
  "Bootstrap",
  "JavaScript",
  "TypeScript",
  "React",
  "Vue",
  "Next.js",
  "tRPC",
  "Zod",
  "React Query",
  "Node.js",
  "Git",
  "Laravel",
  "InertiaJS",
  "Tailwind",
  "Prisma",
  "Redux",
  "Express",
  "PostgreSQL",
  "Framer Motion",
] as const;
