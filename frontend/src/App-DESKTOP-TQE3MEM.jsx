import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

// Page Imports
import Login from "./Login";
import MagicNav from "./MagicNav";
import Home from "./Home";
import Social from "./SocialTemp";
import Profile from "./Profile";
import Courses from "./Courses";
import InstrumentDetails from "./InstrumentDetails";
import LessonPlayer from "./LessonPlayer";
import SaptakAdmin from "./SaptakAdmin"; 

// ----------------------------
// HELPER: PROTECTED ROUTE (Standard User)
// ----------------------------
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("userEmail");
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// ----------------------------
// HELPER: ADMIN ROUTE (STRICT ACCESS)
// ----------------------------
const AdminRoute = ({ children }) => {
  const userEmail = localStorage.getItem("userEmail");

  // 1. Check if user is logged in at all
  if (!userEmail) {
    return <Navigate to="/login" replace />;
  }

  // 2. STRICT CHECK: Only allow this specific email
  if (userEmail !== "rahulrc7089@gmail.com") {
    // If user is logged in but NOT Rahul, send them to Home
    return <Navigate to="/" replace />;
  }

  // 3. If it is Rahul, render the Admin Page
  return children;
};

// ----------------------------
// Custom Install Popup Component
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

  // Hide MagicNav on: Login, Inside Lessons, and Admin Dashboard
  const showNav =
    location.pathname !== "/login" &&
    location.pathname !== "/admin" && 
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
          
          {/* USER ROUTES */}
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
          <Route path="/social" element={<ProtectedRoute><Social /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/instrument/:name" element={<ProtectedRoute><InstrumentDetails /></ProtectedRoute>} />
          <Route path="/lesson/:courseId/:lessonId" element={<ProtectedRoute><LessonPlayer /></ProtectedRoute>} />

          {/* ADMIN ROUTE (Only Rahul) */}
          <Route path="/admin" element={
            <AdminRoute>
              <SaptakAdmin />
            </AdminRoute>
          } />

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