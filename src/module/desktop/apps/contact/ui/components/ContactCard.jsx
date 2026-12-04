import { Copy, Check } from "lucide-react";

const ContactCard = ({ email, copied, onCopy }) => (
  <section className="space-y-2">
    <img
      src="/contacts/avatars/havoc.webp"
      alt="Daniel Wambua"
      className="size-16 rounded-full object-cover"
    />
    <h3 className="text-lg font-semibold text-zinc-100">Let's Connect</h3>
    <p className="max-w-2xl text-sm leading-5 text-zinc-400">
      Cybersecurity researcher and software developer. Reach out about projects, jobs, hackathons,
      CTFs, or tech.
    </p>
    <button
      type="button"
      aria-label={`Copy email address ${email}`}
      className="group inline-flex items-center gap-2 pt-1 text-left"
      onClick={() => onCopy(email, "email")}
    >
      <span className="text-sm font-semibold text-zinc-100 transition-colors group-hover:text-white">
        {email}
      </span>
      {copied === "email" ? (
        <Check size={16} className="text-green-400 animate-in zoom-in" />
      ) : (
        <Copy
          size={16}
          className="text-zinc-500 opacity-0 transition-opacity group-hover:opacity-100"
        />
      )}
      {copied === "email" && (
        <span className="text-xs font-medium text-green-400 animate-in fade-in">Copied!</span>
      )}
    </button>
  </section>
);

export default ContactCard;
