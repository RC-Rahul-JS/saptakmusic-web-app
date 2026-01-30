// MagicNav.jsx
import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // IMPORT THIS

const MagicNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const containerRef = useRef(null);
  const [itemWidth, setItemWidth] = useState(0);

  // Define routes for each menu index
  const menus = [
    { icon: "home", path: "/" },
    { icon: "course", path: "/courses" },
    { icon: "social", path: "/social" },
    { icon: "user", path: "/profile" },
  ];

  // Determine active index based on current URL path
  const activeIndex = menus.findIndex((menu) => menu.path === location.pathname);
  const active = activeIndex === -1 ? 0 : activeIndex;

  useEffect(() => {
    // ... existing resize logic ...
    if (containerRef.current) {
      const w = containerRef.current.offsetWidth / 4;
      setItemWidth(w);
    }
    const handleResize = () => {
      if (containerRef.current) {
        const w = containerRef.current.offsetWidth / 4;
        setItemWidth(w);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    // Only returning the NAVBAR part here, not the background wrapper
    <div
      ref={containerRef}
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[100vw] sm:w-[420px] h-[80px] bg-white/10 backdrop-blur-xl rounded-t-2xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-center z-50"
    >
      {/* MOVING CIRCLE */}
      <div
        className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-events-none flex items-center justify-center"
        style={{
          left: itemWidth * active + itemWidth / 2 - 28,
        }}
      >
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-red-400 to-white/30 shadow-[0_0_20px_rgba(230,14,14,0.6)] flex items-center justify-center">
          <span className="text-white animate-pulse">
            <Icon name={menus[active].icon} />
          </span>
        </div>
      </div>

      {/* NAV ITEMS */}
      <div className="grid grid-cols-4 w-full h-full">
        {menus.map((menu, i) => (
          <button
            key={i}
            onClick={() => navigate(menu.path)} // Use navigate here
            className="z-10 flex items-center justify-center"
          >
            <span
              className={`transition-all duration-300 ${
                active === i
                  ? "opacity-0 scale-50"
                  : "opacity-100 scale-100 text-gray-500 hover:text-white"
              }`}
            >
              <Icon name={menu.icon} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ... Icon component remains the same ...
const Icon = ({ name }) => {
  const cls = "w-6 h-6 stroke-current stroke-[2]";
  switch (name) {
    case "home":
      return (
         <svg fill="none" viewBox="0 0 24 24" className={cls}>
           <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
           <polyline points="9 22 9 12 15 12 15 22" />
         </svg>
      );
    case "course":
       return (
         <svg fill="none" viewBox="0 0 24 24" className={cls}>
           <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
           <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
         </svg>
       );
    case "social":
       return (
         <svg fill="none" viewBox="0 0 24 24" className={cls}>
           <circle cx="18" cy="5" r="3" />
           <circle cx="6" cy="12" r="3" />
           <circle cx="18" cy="19" r="3" />
           <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
           <line x1="15.4" y1="6.5" x2="8.6" y2="10.5" />
         </svg>
       );
    case "user":
       return (
         <svg fill="none" viewBox="0 0 24 24" className={cls}>
           <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
           <circle cx="12" cy="7" r="4" />
         </svg>
       );
    default:
      return null;
  }
};

export default MagicNav;