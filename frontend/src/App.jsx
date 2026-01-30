import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom"; // 1. Added 'Navigate'

// Page Imports
import Login from "./Login";
import MagicNav from "./MagicNav";
import Home from "./Home";
import Social from "./SocialTemp";
import Profile from "./Profile";
import Courses from "./Courses";
import InstrumentDetails from "./InstrumentDetails";
import LessonPlayer from "./LessonPlayer";

// ----------------------------
// HELPER: PROTECTED ROUTE (New Code)
// ----------------------------
// This checks if the user is logged in. If not, it forces them to Login.
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("userEmail"); // Check for saved email
  if (!user) {
    return <Navigate to="/login" replace />; // Redirect to Login
  }
  return children; // Show the page
};

// ----------------------------
// Custom Install Popup Component (Unchanged)
// ----------------------------
const InstallPopup = ({ visible, onInstall, onClose }) => {
  if (!visible) return null;
  return (
    <div className="fixed bottom-0 left-0 w-full px-5 pb-6 animate-fade-in z-[9999]">
      <div className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Install Saptak App</h3>
          <p className="text-sm text-gray-500">Fast • Offline • Full screen</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onClose} className="px-3 py-1 text-sm rounded-lg text-gray-600 bg-gray-200">Later</button>
          <button onClick={onInstall} className="px-4 py-2 text-sm rounded-xl bg-purple-600 text-white shadow-md">Install</button>
        </div>
      </div>
    </div>
  );
};

// -----------------------------
// Main App Content
// -----------------------------
const AppContent = () => {
  const location = useLocation();

  const showNav =
    location.pathname !== "/login" &&
    !location.pathname.includes("/instrument/") &&
    !location.pathname.includes("/lesson/");

  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPopup, setShowInstallPopup] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPopup(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setShowInstallPopup(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-pink-200 to-orange-100 relative overflow-x-hidden">
      
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-300/40 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-orange-300/40 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: "2s" }}></div>
      </div>

      {/* Actual Pages */}
      <div className="relative z-10">
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* 2. PROTECT THE HOME ROUTE */}
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />

          <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
          <Route path="/social" element={<ProtectedRoute><Social /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/instrument/:name" element={<ProtectedRoute><InstrumentDetails /></ProtectedRoute>} />
          <Route path="/lesson/:courseId/:lessonId" element={<ProtectedRoute><LessonPlayer /></ProtectedRoute>} />
        </Routes>
      </div>

      {/* Footer Nav */}
      {showNav && <MagicNav />}

      {/* Install Popup */}
      <InstallPopup visible={showInstallPopup} onInstall={handleInstall} onClose={() => setShowInstallPopup(false)} />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;