import useWindowsStore from "@store/window";

const appearanceOptions = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "auto", label: "Auto" },
];

const SettingsAppearancePane = () => {
  const appearanceMode = useWindowsStore((state) => state.systemSettings.appearanceMode || "light");
  const updateSystemSetting = useWindowsStore((state) => state.updateSystemSetting);

  return (
    <div className="mx-auto max-w-2xl animate-in fade-in slide-in-from-bottom-2 p-8 duration-300">
      <h3 className="mb-4 ml-1 text-[12px] font-semibold uppercase tracking-wider text-gray-500">
        Appearance
      </h3>
      <div className="mb-6 flex gap-6" role="group" aria-label="Appearance mode">
        {appearanceOptions.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={appearanceMode === id}
            onClick={() => updateSystemSetting("appearanceMode", id)}
            className="flex flex-col items-center gap-2"
          >
            <span
              aria-hidden="true"
              className={`flex h-16 w-24 overflow-hidden rounded-md border-2 shadow-sm transition-all ${
                appearanceMode === id
                  ? "border-blue-500"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {id === "auto" ? (
                <>
                  <span className="flex-1 bg-gray-100 p-1">
                    <span className="block h-full rounded-sm bg-white shadow-sm" />
                  </span>
                  <span className="flex-1 bg-[#1e1e1e] p-1">
                    <span className="block h-full rounded-sm bg-[#2c2c2e] shadow-sm" />
                  </span>
                </>
              ) : (
                <span className={`flex-1 p-1 ${id === "dark" ? "bg-[#1e1e1e]" : "bg-gray-100"}`}>
                  <span
                    className={`block h-full rounded-sm shadow-sm ${
                      id === "dark" ? "bg-[#2c2c2e]" : "bg-white"
                    }`}
                  />
                </span>
              )}
            </span>
            <span
              className={`text-[12px] font-medium ${
                appearanceMode === id ? "font-semibold text-gray-900" : "text-gray-500"
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
      <p className="ml-1 text-xs text-gray-500">
        {appearanceMode === "auto"
          ? "Automatically follows your device appearance."
          : `${appearanceMode === "dark" ? "Dark" : "Light"} appearance is selected.`}
      </p>
    </div>
  );
};

export default SettingsAppearancePane;
