import React, { useState, useEffect } from "react";
import WindowControls from "@components/WindowControls";
import windowWrapper from "@hoc/windowWrapper";
import useWindowsStore from "@store/window";
import { Globe } from "lucide-react";
import { EMAIL } from "@constants";
import ContactCard from "./ContactCard";
import ContactList from "./ContactList";
import ContactAboutModal from "./ContactAboutModal";

const Contact = () => {
  const { windows, setWindowData } = useWindowsStore();
  const [showAbout, setShowAbout] = useState(false);
  const [redirectSocial, setRedirectSocial] = useState(null);

  useEffect(() => {
    if (windows.contact?.data?.openAbout) {
      setShowAbout(true);
      setWindowData("contact", { ...windows.contact.data, openAbout: false });
    }
  }, [windows.contact?.data?.openAbout, windows.contact?.data, setWindowData]);

  const [copied, setCopied] = useState("");

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(""), 2000);
  };

  return (
    <>
      <div className="flex flex-col h-full w-full @container bg-[#171717] text-zinc-100 rounded-xl overflow-hidden relative">
        <div id="window-header" className="shrink-0 !bg-[#171717] !border-b-[#303030] !px-4 !py-2">
          <WindowControls target={"contact"} />
          <h2 className="flex-1 text-center text-sm font-bold text-zinc-300">Contact Me</h2>
        </div>
        <div className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto">
          <ContactCard email={EMAIL} copied={copied} onCopy={handleCopy} />
          <ContactList onSocialClick={setRedirectSocial} />
        </div>

        {redirectSocial && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center z-[100] animate-in fade-in duration-150">
            <div className="bg-[#222] border border-zinc-700 p-5 rounded-2xl shadow-2xl max-w-sm w-full mx-4 text-center space-y-4 transform animate-in zoom-in-95 duration-150">
              <div className="w-11 h-11 bg-blue-950 text-blue-300 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <Globe className="w-5 h-5 animate-pulse" />
              </div>
              <div className="space-y-1 text-zinc-100">
                <h3 className="text-sm font-bold text-zinc-100">Open External Link</h3>
                <p className="text-[11.5px] text-zinc-400 leading-relaxed font-medium">
                  Do you want to open the social link for{" "}
                  <span className="font-bold text-zinc-200">{redirectSocial.text}</span>?
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setRedirectSocial(null)}
                  className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-600 text-zinc-100 rounded-xl text-xs font-bold transition-all cursor-pointer border border-zinc-700"
                >
                  Cancel
                </button>
                <a
                  href={redirectSocial.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setRedirectSocial(null)}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center cursor-pointer text-center"
                >
                  Open Link
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
      <ContactAboutModal show={showAbout} onClose={() => setShowAbout(false)} />
    </>
  );
};

const ContactWindow = windowWrapper(Contact, "contact");
export default ContactWindow;
