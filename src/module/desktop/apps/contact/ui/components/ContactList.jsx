import { socials } from "@constants";

const ContactList = ({ onSocialClick }) => (
  <ul className="grid grid-cols-3 gap-2">
    {socials.map((social) => (
      <li key={social.id} style={{ backgroundColor: social.bg }} className="min-w-0">
        <a
          href={social.link}
          onClick={(e) => {
            e.preventDefault();
            onSocialClick(social);
          }}
          title={social.text}
          className="flex h-full flex-col justify-between gap-2"
        >
          <img src={social.icon} alt="" className="size-5" />
          <p>{social.text}</p>
        </a>
      </li>
    ))}
  </ul>
);

export default ContactList;
