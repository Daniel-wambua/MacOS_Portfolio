import { EMAIL, GITHUB_PROFILE, PORTFOLIO_URL, projects, techStack } from "@constants";
import { GUNS_LOL_URL, LINKEDIN_URL, TWITTER_URL } from "@constants/env";

const commandHelp = [
  ["help", "Show available commands"],
  ["clear", "Clear the terminal"],
  ["echo <text>", "Print text"],
  ["date", "Show the current date and time"],
  ["whoami", "Show the current user"],
  ["pwd", "Show the current directory"],
  ["ls", "List portfolio files"],
  ["cat <file>", "Read about.txt, contact.txt, projects.txt, or skills.txt"],
  ["about", "Show portfolio owner details"],
  ["techstack", "Display technical skills"],
  ["projects", "Display portfolio projects"],
  ["contact", "Show contact links"],
  ["sudo", "Show the simulated permission response"],
];

export const TERMINAL_SHORTCUTS = [
  { label: "help", cmd: "help" },
  { label: "clear", cmd: "clear" },
  { label: "whoami", cmd: "whoami" },
  { label: "pwd", cmd: "pwd" },
  { label: "ls", cmd: "ls" },
  { label: "about", cmd: "about" },
  { label: "techstack", cmd: "techstack" },
  { label: "projects", cmd: "projects" },
  { label: "contact", cmd: "contact" },
];

const heading = (text) => `\x1b[1;38;2;219;39;119m=== ${text} ===\x1b[0m`;
const label = (text) => `\x1b[1;38;2;16;185;129m${text}\x1b[0m`;
const detail = (text) => `\x1b[38;2;75;85;99m${text}\x1b[0m`;

const aboutLines = () => [
  heading("About Daniel Wambua"),
  `${label("Name:")} ${detail("Daniel Wambua")}`,
  `${label("Role:")} ${detail("Full-Stack Developer & Designer")}`,
  `${label("Location:")} ${detail("Kenya")}`,
  `${label("Email:")} ${detail(EMAIL)}`,
  `${label("GitHub:")} ${detail(GITHUB_PROFILE)}`,
  `${label("Portfolio:")} ${detail(PORTFOLIO_URL)}`,
];

const contactLines = () => [
  heading("Contact"),
  `${label("Email:")} ${detail(EMAIL)}`,
  `${label("X:")} ${detail(TWITTER_URL)}`,
  `${label("LinkedIn:")} ${detail(LINKEDIN_URL)}`,
  `${label("Guns.lol:")} ${detail(GUNS_LOL_URL)}`,
];

const techStackLines = () =>
  techStack.flatMap(({ category, items }) => [
    `\x1b[1;38;2;6;182;212m${category}:\x1b[0m`,
    detail(items.join(", ")),
  ]);

const projectLines = () =>
  projects.flatMap((project) => {
    const lines = [
      `${label(`• ${project.title}`)}`,
      `\x1b[1;38;2;245;158;11mDescription:\x1b[0m`,
      detail(project.description),
    ];
    if (project.link) lines.push(`Live demo: ${project.link}`);
    if (project.github) lines.push(`GitHub: ${project.github}`);
    lines.push("");
    return lines;
  });

const fileContents = {
  "about.txt": aboutLines,
  "contact.txt": contactLines,
  "projects.txt": projectLines,
  "skills.txt": techStackLines,
};

export const executeTerminalCommand = (input) => {
  const commandLine = input.trim();
  if (!commandLine) return { clear: false, lines: [] };

  const [command, ...args] = commandLine.split(/\s+/);
  const baseCommand = command.toLowerCase();
  const argumentText = commandLine.slice(command.length).trimStart();

  switch (baseCommand) {
    case "help":
    case "?":
      return {
        clear: false,
        lines: [
          heading("Available Commands"),
          ...commandHelp.map(
            ([name, description]) => `${label(name.padEnd(17))} ${detail(description)}`,
          ),
        ],
      };
    case "clear":
    case "cls":
      return { clear: true, lines: [] };
    case "echo":
      return { clear: false, lines: [argumentText] };
    case "date":
      return { clear: false, lines: [new Date().toString()] };
    case "whoami":
      return { clear: false, lines: [detail("havoc")] };
    case "pwd":
      return { clear: false, lines: [detail("/Users/havoc")] };
    case "ls":
      return { clear: false, lines: [detail("about.txt  contact.txt  projects.txt  skills.txt")] };
    case "cat": {
      const fileName = args[0]?.toLowerCase();
      const fileContent = Object.prototype.hasOwnProperty.call(fileContents, fileName)
        ? fileContents[fileName]
        : null;
      return fileContent
        ? { clear: false, lines: fileContent() }
        : {
            clear: false,
            lines: [args[0] ? `cat: ${args[0]}: No such file or directory` : "usage: cat <file>"],
          };
    }
    case "about":
      return { clear: false, lines: aboutLines() };
    case "techstack":
    case "skills":
      return { clear: false, lines: [heading("Tech Stack"), ...techStackLines()] };
    case "projects":
    case "project":
      return { clear: false, lines: [heading("Portfolio Projects"), ...projectLines()] };
    case "contact":
    case "links":
      return { clear: false, lines: contactLines() };
    case "sudo":
      return {
        clear: false,
        lines: ["\x1b[31mhavoc is not in the sudoers file. This incident will be reported.\x1b[0m"],
      };
    default:
      return { clear: false, lines: [`\x1b[31mzsh: command not found: ${command}\x1b[0m`] };
  }
};
