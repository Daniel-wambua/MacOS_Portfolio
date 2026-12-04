import { BLOG_URL, PROJECT_1_URL, PROJECT_2_URL, PROJECT_3_URL, PROJECT_4_URL } from "@constants";

export const DEFAULT_BOOKMARKS = [
  {
    id: 1,
    title: "Portfolio",
    url: typeof window !== "undefined" ? window.location.origin : "http://localhost:3000",
    img: "/brands/portfolio.webp",
  },
  {
    id: 2,
    title: "BlackBook",
    url: PROJECT_1_URL,
    img: "/brands/blackbook.webp",
  },
  {
    id: 3,
    title: "CyberHub",
    url: PROJECT_3_URL,
    img: "/brands/cyberhub.webp",
  },
  {
    id: 4,
    title: "Vanta",
    url: PROJECT_2_URL,
    img: "/brands/vanta.webp",
  },
  {
    id: 5,
    title: "Personal CV",
    url: PROJECT_4_URL,
    img: "/projects/desktop/cv.webp",
  },
  {
    id: 6,
    title: "Wikipedia",
    url: "https://en.wikipedia.org",
    img: "https://en.wikipedia.org/favicon.ico",
  },
  {
    id: 7,
    title: "OpenStreetMap",
    url: "https://openstreetmap.org",
    img: "/brands/openstreetmap.webp",
  },
  {
    id: 8,
    title: "Havoc's Blog",
    url: BLOG_URL,
    img: "/system/icons/social/blog.svg",
  },
];
