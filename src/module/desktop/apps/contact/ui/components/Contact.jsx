import React, { useState, useEffect } from "react";
import WindowControls from "@components/WindowControls";
import windowWrapper from "@hoc/windowWrapper";
import useWindowsStore from "@store/window";
import { EMAIL } from "@constants";
import ContactCard from "./ContactCard";
import ContactList from "./ContactList";
import ContactAboutModal from "./ContactAboutModal";

const Contact = () => {
  const { windows, setWindowData } = useWindowsStore();
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    if (windows.contact?.data?.openAbout) {
      setShowAbout(true);
      setWindowData("contact", { ...windows.contact.data, openAbout: false });
    }
  }, [windows.contact?.data?.openAbout, windows.contact?.data, setWindowData]);

  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState("");

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setCopyError("");
    } catch (error) {
      console.error("Could not copy contact detail:", error);
      setCopied("");
      setCopyError(label);
    }

    setTimeout(() => {
      setCopied("");
      setCopyError("");
    }, 2000);
  };

  return (
    <>
      <div className="relative flex h-full w-full @container flex-col overflow-hidden rounded-xl bg-white">
        <div id="window-header" className="shrink-0 !bg-gray-50 !border-b-[#d1d1d1] !px-4 !py-2">
          <WindowControls target={"contact"} />
          <h2 className="flex-1 text-center text-sm font-bold text-gray-500">Contact Me</h2>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          <ContactCard email={EMAIL} copied={copied} copyError={copyError} onCopy={handleCopy} />
          <ContactList />
        </div>
      </div>
      <ContactAboutModal show={showAbout} onClose={() => setShowAbout(false)} />
    </>
  );
};

const ContactWindow = windowWrapper(Contact, "contact");
export default ContactWindow;
