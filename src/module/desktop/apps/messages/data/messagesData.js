import { GITHUB_PROFILE } from "@constants";

export const INITIAL_CONVERSATIONS = [
  {
    id: "havoc",
    name: "Daniel Wambua",
    avatar: "/contacts/avatars/havoc.webp",
    avatarColor: "bg-gradient-to-tr from-blue-500 to-indigo-500",
    initials: "D",
    unread: true,
    email: "havocxsec@proton.me",
    github: GITHUB_PROFILE,
    messages: [
      {
        id: 1,
        text: "Hey there! Welcome to my macOS portfolio.",
        sender: "them",
        time: "10:00 AM",
      },
      {
        id: 2,
        text: "Feel free to ask me anything here. I have automated some quick replies!",
        sender: "them",
        time: "10:01 AM",
      },
      {
        id: 3,
        text: "Try asking about: 'projects', 'skills', or 'contact'.",
        sender: "them",
        time: "10:01 AM",
      },
    ],
  },
  {
    id: "Daniel",
    name: "Daniel Wambua",
    avatar: "/contacts/avatars/richie.webp",
    avatarColor: "bg-gradient-to-tr from-indigo-500 to-purple-600",
    initials: "B",
    unread: false,
    email: "havocxsec@proton.me",
    github: "https://github.com",
    messages: [
      {
        id: 1,
        text: "Hey Daniel, did you check the new desktop mockup?",
        sender: "them",
        time: "Yesterday",
      },
      {
        id: 2,
        text: "Yeah, it looks super clean! The glassmorphism fits perfectly.",
        sender: "me",
        time: "Yesterday",
      },
      { id: 3, text: "Awesome! Let's get it deployed soon.", sender: "them", time: "Yesterday" },
    ],
  },
  {
    id: "Richie",
    name: "Richie Havoc",
    avatar: "/contacts/avatars/richie-havoc.webp",
    avatarColor: "bg-gradient-to-tr from-purple-500 to-pink-600",
    initials: "M",
    unread: false,
    email: "havocxsec@proton.me",
    github: "https://github.com",
    messages: [
      {
        id: 1,
        text: "Hey richie! I'm online now. Let me know if you need help with coding.",
        sender: "them",
        time: "Yesterday",
      },
    ],
  },
];
