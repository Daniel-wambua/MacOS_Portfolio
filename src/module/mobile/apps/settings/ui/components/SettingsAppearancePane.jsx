import useWindowsStore from "@store/window";

const appearanceOptions = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "auto", label: "Automatic" },
];

const SettingsAppearancePane = () => {
  const appearanceMode = useWindowsStore((state) => state.systemSettings.appearanceMode || "light");
  const updateSystemSetting = useWindowsStore((state) => state.updateSystemSetting);

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 space-y-6 px-4 py-6 duration-300">
      <div>
        <h3 className="mb-4 ml-3 text-[12px] font-bold uppercase tracking-wider text-gray-400">
          Appearance
        </h3>
        <div
          className="grid grid-cols-3 gap-3 rounded-2xl border border-black/5 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
          role="group"
          aria-label="Appearance mode"
        >
          {appearanceOptions.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={appearanceMode === id}
              onClick={() => updateSystemSetting("appearanceMode", id)}
              className="flex flex-col items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className={`flex h-[92px] w-full max-w-[85px] overflow-hidden rounded-xl border-2 transition-all ${
                  appearanceMode === id
                    ? "border-blue-500 ring-2 ring-blue-500/10"
                    : "border-zinc-200 opacity-70"
                }`}
              >
                {id === "auto" ? (
                  <>
                    <span className="flex-1 bg-zinc-100 p-1">
                      <span className="block h-full rounded-sm bg-white shadow-sm" />
                    </span>
                    <span className="flex-1 bg-zinc-900 p-1">
                      <span className="block h-full rounded-sm bg-zinc-800 shadow-sm" />
                    </span>
                  </>
                ) : (
                  <span className={`flex-1 p-1 ${id === "dark" ? "bg-zinc-900" : "bg-zinc-100"}`}>
                    <span
                      className={`block h-full rounded-sm shadow-sm ${
                        id === "dark" ? "bg-zinc-800" : "bg-white"
                      }`}
                    />
                  </span>
                )}
              </span>
              <span
                className={`text-xs ${
                  appearanceMode === id ? "font-bold text-blue-500" : "font-semibold text-gray-500"
                }`}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <p className="px-1 text-xs text-gray-500">
        {appearanceMode === "auto"
          ? "Automatically follows your device appearance."
          : `${appearanceMode === "dark" ? "Dark" : "Light"} appearance is selected.`}
      </p>
    </div>
  );
};

export default SettingsAppearancePane;
