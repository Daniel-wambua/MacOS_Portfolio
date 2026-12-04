import { Copy, Check, Mail } from "lucide-react";

const ContactCard = ({ email, copied, copyError, onCopy }) => (
  <section className="space-y-2.5">
    <img
      src="/contacts/avatars/havoc.webp"
      alt="Daniel Wambua"
      className="size-20 rounded-full object-cover"
    />
    <h3>Let's Connect</h3>
    <p className="max-w-xl text-sm leading-relaxed text-gray-600">
      Cybersecurity researcher and software developer building security-focused tools and thoughtful
      web experiences.
    </p>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
      >
        <Mail size={15} aria-hidden="true" />
        {email}
      </a>
      <button
        type="button"
        aria-label={`Copy email address ${email}`}
        className="group inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-blue-600"
        onClick={() => onCopy(email, "email")}
      >
        {copied === "email" ? (
          <Check size={14} className="text-green-600" aria-hidden="true" />
        ) : (
          <Copy
            size={14}
            className="text-gray-400 transition-colors group-hover:text-blue-600"
            aria-hidden="true"
          />
        )}
        {copied === "email" ? "Copied" : "Copy email"}
      </button>
    </div>
    {copyError && (
      <p className="text-xs text-red-600" role="status">
        Could not copy the email address.
      </p>
    )}
  </section>
);

export default ContactCard;
