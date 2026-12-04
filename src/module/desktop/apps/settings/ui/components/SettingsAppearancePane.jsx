import useWindowsStore from "@store/window";

const SettingsAppearancePane = () => {
  const appearanceMode = useWindowsStore((state) => state.systemSettings.appearanceMode || "dark");
  const updateSystemSetting = useWindowsStore((state) => state.updateSystemSetting);
  const modes = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "auto", label: "Auto" },
  ];

  return (
    <div className="max-w-2xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <h3 className="text-[12px] font-semibold text-gray-500 uppercase tracking-wider ml-1 mb-4">
        Appearance
      </h3>
      <div className="flex gap-8 mb-6">
        {modes.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={appearanceMode === id}
            onClick={() => updateSystemSetting("appearanceMode", id)}
            className="flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-500"
          >
            <div
              data-appearance-preview={id === "light" ? "light" : undefined}
              className={`w-24 h-16 rounded-md border-2 shadow-sm overflow-hidden flex flex-col transition-all ${
                appearanceMode === id
                  ? "border-blue-500"
                  : "border-transparent opacity-60 hover:opacity-100"
              } ${id === "light" ? "bg-gray-100" : id === "dark" ? "bg-gray-800" : "bg-gradient-to-r from-gray-100 to-gray-800"}`}
            >
              {id === "auto" ? (
                <>
                  <div className="h-4 flex">
                    <div
                      data-appearance-preview="light"
                      className="flex-1 bg-white border-b border-gray-200"
                    />
                    <div className="flex-1 bg-[#2c2c2e] border-b border-black" />
                  </div>
                  <div className="flex-1 flex">
                    <div data-appearance-preview="light" className="flex-1 bg-gray-100 p-1">
                      <div className="w-full h-full bg-white rounded-sm shadow-sm" />
                    </div>
                    <div className="flex-1 bg-[#1e1e1e] p-1">
                      <div className="w-full h-full bg-[#2c2c2e] rounded-sm shadow-sm" />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div
                    className={`h-4 border-b ${
                      id === "light" ? "bg-white border-gray-200" : "bg-[#2c2c2e] border-black"
                    }`}
                  />
                  <div className={`flex-1 p-1 ${id === "light" ? "bg-gray-100" : "bg-[#1e1e1e]"}`}>
                    <div
                      data-appearance-preview={id}
                      className={`w-full h-full rounded-sm shadow-sm ${
                        id === "light" ? "bg-white" : "bg-[#2c2c2e]"
                      }`}
                    />
                  </div>
                </>
              )}
            </div>
            <span
              className={`text-[12px] font-medium transition-colors ${
                appearanceMode === id ? "text-gray-900 font-semibold" : "text-gray-500"
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      <p className="ml-1 text-[12px] text-gray-500">
        Auto follows your device&apos;s appearance setting.
      </p>
    </div>
  );
};

export default SettingsAppearancePane;
