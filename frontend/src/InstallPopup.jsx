import React from "react";

const InstallPopup = ({ visible, onInstall, onClose }) => {
  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full px-5 pb-6 animate-fade-in z-[9999]">
      <div className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Install Saptak App</h3>
          <p className="text-sm text-gray-500">
            Fast • Full-Screen • Offline Mode
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="px-3 py-1 text-sm rounded-lg text-gray-600 bg-gray-200"
          >
            Later
          </button>

          <button
            onClick={onInstall}
            className="px-4 py-2 text-sm rounded-xl bg-purple-600 text-white shadow-md active:scale-95"
          >
            Install
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallPopup;
