import {
  PROJECT_1_URL,
  PROJECT_1_GITHUB,
  PROJECT_2_URL,
  PROJECT_2_GITHUB,
  PROJECT_3_URL,
  PROJECT_3_GITHUB,
  PROJECT_4_URL,
  PROJECT_4_GITHUB,
} from "./env";

export const projects = [
  {
    id: 1,
    title: "BlackBook MCP",
    description:
      "A cybersecurity knowledge platform that connects research, technical documentation, and security intelligence in one searchable system for storing, retrieving, and exploring security knowledge.",
    image: "/projects/desktop/blackbook.webp",
    link: PROJECT_1_URL,
    github: PROJECT_1_GITHUB,
  },
  {
    id: 2,
    title: "Vanta",
    description:
      "A centralized security operations platform designed to help security teams monitor digital assets, investigate threats, track vulnerabilities, and manage security events from a unified interface.",
    image: "/projects/desktop/vanta.webp",
    link: PROJECT_2_URL,
    github: PROJECT_2_GITHUB,
  },
  {
    id: 3,
    title: "CyberHub",
    description:
      "A cybersecurity resource hub that brings together tools, learning materials, references, and technical resources for security researchers, developers, and cybersecurity learners.",
    image: "/projects/desktop/cyberhub.webp",
    link: PROJECT_3_URL,
    github: PROJECT_3_GITHUB,
  },
  {
    id: 4,
    title: "Personal CV",
    description:
      "A personal resume and portfolio website built with Svelte and JSON Resume, featuring structured professional information, project showcases, and automated PDF generation.",
    image: "/projects/desktop/cv.webp",
    link: PROJECT_4_URL,
    github: PROJECT_4_GITHUB,
  },
];
