import { socials } from "@constants";

const ContactList = () => (
  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
    {socials.map(({ id, bg, link, icon, text }) => (
      <li key={id} style={{ backgroundColor: bg }} className="min-w-0">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          title={text}
          className="flex h-full flex-col justify-between gap-5"
        >
          <img src={icon} alt="" className="size-5" />
          <p>{text}</p>
        </a>
      </li>
    ))}
  </ul>
);

export default ContactList;
