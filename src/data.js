import favioImage from "./assets/ProjectImage/favio.png";
import pawguardImage from "./assets/ProjectImage/pawguard.png";
import taskAppImage from "./assets/ProjectImage/task-app.png";
import cleanOpsImage from "./assets/ProjectImage/cleanops.png";
import stegoImage from "./assets/ProjectImage/stego.png";
import tipJarImage from "./assets/ProjectImage/tipJarImage.png";
import motsImage from "./assets/ProjectImage/mots.png";

import htmlIcon from "./assets/icons/html5.svg";
import cssIcon from "./assets/icons/css.svg";
import jsIcon from "./assets/icons/javascript.svg";
import reactIcon from "./assets/icons/react.svg";
import springIcon from "./assets/icons/spring.svg";
import mongoIcon from "./assets/icons/mongodb.svg";
import firebaseIcon from "./assets/icons/firebase.svg";
import mulesoftIcon from "./assets/icons/mulesoft.svg";
import gitIcon from "./assets/icons/github.svg";
import figmaIcon from "./assets/icons/figma.svg";
import javaIcon from "./assets/icons/java-icon.svg";
import mysqlIcon from "./assets/icons/mysql.svg";
import nodeIcon from "./assets/icons/nodedotjs.svg";
import expressIcon from "./assets/icons/express.svg";

export const profile = {
  name: "Thalha Uzair",
  role: "Software Engineer",
  tagline:
    "I build full-stack applications and API integrations that are scalable, fast, and pleasant to use.",
  location: "Canada",
  email: "thalhauzair4@gmail.com",
  github: "https://github.com/thalhauzair1",
  linkedin: "https://www.linkedin.com/in/thalha-uzair/",
  resume: "/resume/thalhauzair_resume.pdf",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// Most recent first
export const experience = [
  {
    title: "Associate Developer",
    company: "Best Buy Canada",
    date: "Oct 2025 — Present",
    location: "Vancouver, Canada",
    skills: ["IFS FSM", "Spec-Driven Development", "AI-Assisted Dev", "Code Review"],
    description:
      "Building features and workflow improvements on IFS Field Service Management (FSM). Following a spec-driven approach, using AI-powered tools to turn structured requirements into working software faster.",
  },
  {
    title: "Geek Squad Technician",
    company: "Best Buy",
    date: "Oct 2023 — Oct 2025",
    location: "Canada",
    skills: ["Technical Support", "Diagnostics", "Customer Service"],
    description:
      "Delivered expert repair services and technical solutions, assisting customers with troubleshooting, repairs, and installations while ensuring optimal device performance and security.",
  },
  {
    title: "Apple Repair Technician",
    company: "Tbooth Wireless",
    date: "Feb 2023 — Oct 2023",
    location: "Canada",
    skills: ["Hardware Repair", "Diagnostics", "Customer Service"],
    description:
      "Performed diagnostics and repairs on Apple devices, providing high-quality repair services with an excellent customer experience and technical support.",
  },
  {
    title: "Developer",
    company: "Capgemini",
    date: "Nov 2020 — Nov 2022",
    location: "India",
    skills: ["Java", "Spring Boot", "AngularJS", "MySQL", "Liquibase"],
    description:
      "Developed and maintained enterprise applications. Built and optimized RESTful APIs, improved application performance, and collaborated with cross-functional teams to deliver scalable software solutions.",
  },
  {
    title: "MuleSoft Intern",
    company: "Capgemini",
    date: "Jan 2020 — Sep 2020",
    location: "Remote",
    skills: ["MuleSoft", "Dell Boomi", "API Integration", "Spring Boot"],
    description:
      "Where my tech journey started. Trained in MuleSoft and Dell Boomi, building a solid foundation in API integration and enterprise middleware, and earned a Dell Boomi certification in cloud-based integration.",
  },
];

export const projects = [
  {
    title: "Mots: French Vocabulary Revision",
    description:
      "An offline-first, installable web app for learning French vocabulary (add, listen, practice, review, remember) with spaced repetition. Includes 425 built-in A1–B1 words in 34 categories and 21 grammar cards, native-speaker audio from Lingua Libre with text-to-speech fallback, and pronunciation practice with your own recordings. No accounts or dependencies; all data stays on the device.",
    stack: ["JavaScript", "Service Worker", "IndexedDB", "Web Speech API", "PWA", "GitHub Pages"],
    link: "https://thalhauzair1.github.io/french_vocab/#/",
    image: motsImage,
  },
  {
    title: "Web3 Tip Jar Widget",
    description:
      "A reusable React component that lets users send ETH tips through MetaMask, with live ETH→USD conversion, confetti animations, and secure .env wallet setup.",
    stack: ["React", "Ethers.js", "MetaMask", "CoinGecko API", "Vercel"],
    link: "https://web3-tip-jar.vercel.app/",
    image: tipJarImage,
  },
  {
    title: "Steganography Web App",
    description:
      "A full-stack app that hides and decodes secret messages inside PNG images using LSB steganography. Built with Java Spring Boot and deployed on Railway.",
    stack: ["Java", "Spring Boot", "JavaScript", "HTML", "CSS", "Railway"],
    link: "https://steganography-e300.up.railway.app/",
    image: stegoImage,
  },
  {
    title: "CleanOps",
    description:
      "A mobile app that optimizes housekeeping operations for hotels.",
    stack: ["React Native", "Node.js", "Azure MySQL", "Amazon EC2", "AWS S3", "JWT"],
    link: "https://cleanops-landingpage.vercel.app/",
    image: cleanOpsImage,
  },
  {
    title: "PawGuard",
    description:
      "An app for pet safety and tracking, developed with React.",
    stack: ["React", "Node.js", "MongoDB", "AWS S3", "Amazon EC2", "JWT"],
    link: null,
    image: pawguardImage,
  },
  {
    title: "Task Management App",
    description:
      "A task management application built with React and Redux.",
    stack: ["React", "Redux", "Node.js", "CSS", "Vercel"],
    link: "https://task-management-xi-three.vercel.app/",
    image: taskAppImage,
  },
  {
    title: "FAVIO",
    description:
      "A same-day sustainable delivery web application.",
    stack: ["JavaScript", "Firebase", "Google API", "HTML", "CSS", "Vercel"],
    link: "https://favio.vercel.app/",
    image: favioImage,
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: [
      { name: "Java", icon: javaIcon },
      { name: "JavaScript", icon: jsIcon },
      { name: "HTML", icon: htmlIcon },
      { name: "CSS", icon: cssIcon },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { name: "React", icon: reactIcon },
      { name: "Node.js", icon: nodeIcon },
      { name: "Express", icon: expressIcon },
      { name: "Spring", icon: springIcon },
    ],
  },
  {
    label: "Data & Cloud",
    items: [
      { name: "MongoDB", icon: mongoIcon },
      { name: "MySQL", icon: mysqlIcon },
      { name: "Firebase", icon: firebaseIcon },
    ],
  },
  {
    label: "Integration & Tools",
    items: [
      { name: "MuleSoft", icon: mulesoftIcon },
      { name: "Git", icon: gitIcon },
      { name: "Figma", icon: figmaIcon },
    ],
  },
];
