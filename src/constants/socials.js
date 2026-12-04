import {
  BLOG_URL,
  GITHUB_PROFILE,
  GUNS_LOL_URL,
  LINKEDIN_URL,
  PORTFOLIO_URL,
  TWITTER_URL,
} from "./env";

export const socials = [
  {
    id: 1,
    text: "Github",
    icon: "/system/icons/social/github.svg",
    bg: "#f4656b",
    link: GITHUB_PROFILE,
    img: "/brands/github.webp",
  },
  {
    id: 2,
    text: "Portfolio",
    icon: "/system/icons/social/portfolio.svg",
    bg: "#4bcb63",
    link: PORTFOLIO_URL,
    img: "/apps/portfolio.webp",
  },
  {
    id: 3,
    text: "Twitter/X",
    icon: "/system/icons/social/twitter.svg",
    bg: "#ff866b",
    link: TWITTER_URL,
    img: "/brands/x.webp",
  },
  {
    id: 4,
    text: "LinkedIn",
    icon: "/system/icons/social/linkedin.svg",
    bg: "#05b6f6",
    link: LINKEDIN_URL,
    img: "/brands/linkedin.webp",
  },
  {
    id: 5,
    text: "Guns.lol",
    icon: "/system/icons/ui/share.svg",
    bg: "#08b51a",
    link: GUNS_LOL_URL,
  },
  {
    id: 6,
    text: "Blog",
    icon: "/system/icons/social/blog.svg",
    bg: "#5c6bc0",
    link: BLOG_URL,
  },
];
