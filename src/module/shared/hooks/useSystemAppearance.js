import { useEffect, useState } from "react";
import useWindowsStore from "@store/window";

const APPEARANCE_STORAGE_KEY = "macos-portfolio-appearance";
const APPEARANCE_MODES = new Set(["auto", "dark", "light"]);

const useSystemAppearance = () => {
  const appearanceMode = useWindowsStore((state) => state.systemSettings.appearanceMode);
  const updateSystemSetting = useWindowsStore((state) => state.updateSystemSetting);
  const [isPreferenceLoaded, setIsPreferenceLoaded] = useState(false);

  useEffect(() => {
    let savedMode = null;

    try {
      savedMode = window.localStorage.getItem(APPEARANCE_STORAGE_KEY);
    } catch (error) {
      console.warn("Unable to read the saved appearance preference.", error);
    }

    if (APPEARANCE_MODES.has(savedMode)) {
      updateSystemSetting("appearanceMode", savedMode);
    }

    setIsPreferenceLoaded(true);
  }, [updateSystemSetting]);

  useEffect(() => {
    if (!isPreferenceLoaded) return;

    try {
      window.localStorage.setItem(APPEARANCE_STORAGE_KEY, appearanceMode);
    } catch (error) {
      console.warn("Unable to save the appearance preference.", error);
    }
  }, [appearanceMode, isPreferenceLoaded]);

  useEffect(() => {
    if (!isPreferenceLoaded) return undefined;

    const colorPreference =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

    const applyAppearance = () => {
      const isDark =
        appearanceMode === "dark" ||
        (appearanceMode === "auto" && Boolean(colorPreference?.matches));

      document.body.classList.toggle("theme-dark", isDark);
      document.body.classList.toggle("theme-light", !isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
      updateSystemSetting("darkMode", isDark);
    };

    applyAppearance();

    if (appearanceMode !== "auto" || !colorPreference) return undefined;

    if (typeof colorPreference.addEventListener === "function") {
      colorPreference.addEventListener("change", applyAppearance);
      return () => colorPreference.removeEventListener("change", applyAppearance);
    }

    colorPreference.addListener(applyAppearance);
    return () => colorPreference.removeListener(applyAppearance);
  }, [appearanceMode, isPreferenceLoaded, updateSystemSetting]);
};

export default useSystemAppearance;
