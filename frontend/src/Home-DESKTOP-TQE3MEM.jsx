import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";

import {
  Play,
  Pause,
  RotateCcw,
  MoreVertical,
  Clock,
  Zap,
  Trophy,
  TrendingUp,
  Star,
  Music,
  Search,
  X,
  Wind,
  Disc,
  Activity,
  Layers,
  Heart,
  Shuffle,
  Repeat,
} from "lucide-react";

// --- HOLOGRAPHIC INSTRUMENT DATA ---

const fullName = localStorage.getItem("userName");
const firstName = fullName?.split(" ")[0];

const instruments = [
  {
    name: "Sitar",
    type: "String",
    // UPDATED IMAGE (String Instrument Vibe)
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80",
    icon: <Music size={20} />,
    rating: "5.0",
    students: "3.5k",
    grid: "col-span-2",
    // Warm Hologram
    gradient: "from-orange-200 via-rose-200 to-pink-200",
    textColor: "text-rose-900",
    shape: (
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/20 to-rose-400/20 blur-2xl rounded-full translate-x-10 -translate-y-10"></div>
    ),
  },
  {
    name: "Bansuri",
    type: "Wind",
    // UPDATED IMAGE (Flute/Wind)
    image:
      "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&auto=format&fit=crop&q=80",
    icon: <Wind size={20} />,
    rating: "4.9",
    students: "1.2k",
    grid: "col-span-1",
    // Cool Hologram
    gradient: "from-emerald-100 via-teal-100 to-cyan-100",
    textColor: "text-teal-900",
    shape: (
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-400/20 to-cyan-400/20 blur-xl rounded-full -translate-x-5 translate-y-5"></div>
    ),
  },
  {
    name: "Tabla",
    type: "Percussion",
    // UPDATED IMAGE (Drums/Percussion)
    image:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop&q=80",
    icon: <Disc size={20} />,
    rating: "4.8",
    students: "2.8k",
    grid: "col-span-1",
    // Earthy Hologram
    gradient: "from-stone-200 via-amber-100 to-orange-100",
    textColor: "text-amber-900",
    shape: (
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent rounded-[24px]"></div>
    ),
  },
  {
    name: "Tanpura",
    type: "Drone",
    // UPDATED IMAGE (Close up strings)
    image:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80",
    icon: <Activity size={20} />,
    rating: "4.9",
    students: "450",
    grid: "col-span-1",
    // Mystic Hologram
    gradient: "from-violet-100 via-purple-100 to-fuchsia-100",
    textColor: "text-purple-900",
    shape: (
      <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-purple-400/20 blur-xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
    ),
  },
  {
    name: "Harmonium",
    type: "Keys",
    // UPDATED IMAGE (Piano/Keys)
    image:
      "https://images.unsplash.com/photo-1552422535-c45813c61732?w=800&auto=format&fit=crop&q=80",
    icon: <Layers size={20} />,
    rating: "4.7",
    students: "5k+",
    grid: "col-span-1",
    // Sunny Hologram
    gradient: "from-yellow-100 via-amber-100 to-lime-100",
    textColor: "text-yellow-900",
    shape: (
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-yellow-400/10 to-transparent"></div>
    ),
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredInstruments = instruments.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <style>{`
        /* Moving Mesh Gradient Background */
        @keyframes mesh {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .bg-mesh {
          background: radial-gradient(at top left, #F0F9FF, transparent),
                      radial-gradient(at bottom right, #FFF1F2, transparent),
                      linear-gradient(120deg, #e0e7ff, #f3e8ff, #dcfce7);
          background-size: 200% 200%;
          animation: mesh 15s ease infinite;
        }
        /* Sound Wave Animation */
        @keyframes wave-soft {
          0%, 100% { height: 10px; }
          50% { height: 30px; }
        }
        .animate-wave-soft {
          animation: wave-soft 1.2s ease-in-out infinite;
        }
        /* Frosted Glass Utilities */
        .glass-panel {
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.5);
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.05);
        }
      `}</style>

      {/* --- MAIN CONTAINER --- */}
      <div
        className="pb-32 pt-8 px-6 w-full max-w-md mx-auto min-h-screen font-sans 
      animate-fade-in bg-mesh text-slate-800 space-y-8 relative overflow-hidden"
      >
        {/* Floating Orbs for extra depth */}
        <div className="absolute top-[-10%] left-[-20%] w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[-20%] w-80 h-80 bg-cyan-300/30 rounded-full blur-3xl pointer-events-none"></div>

        {/* --- HEADER --- */}
        <div className="flex justify-between items-center pt-2 relative z-10">
          <div>
  <p className="text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
    Morning Riyaaz
  </p>

  <h1 className="text-3xl font-light text-slate-800">
    Namaste,{" "}
    <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
      {firstName || "User"}
    </span>
  </h1>
</div>

          <div className="w-16 h-16 rounded-full glass-panel p-1 shadow-sm">
            <img
              src={logo}
              alt="sapatak"
              className="w-full h-full rounded-full bg-slate-"
            />
          </div>
        </div>

        {/* --- HOLOGRAPHIC MUSIC PLAYER --- */}
        <div className="relative w-full h-[260px] rounded-[32px] overflow-hidden shadow-[0_20px_40px_-10px_rgba(124,58,237,0.15)] z-10 glass-panel border-white/80">
          {/* 1. Dynamic Background Mesh inside Player */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-100/50 via-fuchsia-50/50 to-white/20"></div>

          {/* 2. Abstract Visual Elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-indigo-300/20 to-transparent rounded-bl-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-rose-300/20 to-transparent rounded-tr-[100px]"></div>

          {/* 3. Content */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between z-20">
            {/* Top Bar */}
            <div className="flex justify-between items-center">
              <div className="glass-card px-3 py-1.5 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_10px_#4ade80]"></div>
                <span className="text-[10px] font-bold text-slate-600 tracking-wide">
                  NOW PLAYING
                </span>
              </div>
              <button className="text-slate-400 hover:text-slate-700 transition">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Center: Info & Visualizer */}
            <div className="flex flex-col items-center gap-3">
              {/* Visualizer */}
              <div className="flex items-center gap-1.5 h-10 mb-1">
                {[...Array(7)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full bg-gradient-to-t from-violet-500 to-fuchsia-500 shadow-sm ${
                      isPlaying ? "animate-wave-soft" : "h-2"
                    }`}
                    style={{
                      animationDelay: `${i * 0.1}s`,
                      opacity: isPlaying ? 1 : 0.3,
                    }}
                  ></div>
                ))}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                Raag Yaman
              </h2>
              <p className="text-xs font-semibold text-slate-500 bg-white/50 px-3 py-1 rounded-lg">
                Sitar • Drut Gat
              </p>
            </div>

            {/* Bottom: Controls */}
            <div className="flex items-center justify-between mt-2">
              <span className="text-[10px] font-bold text-slate-400 w-8">
                04:20
              </span>

              <div className="flex items-center gap-6">
                <button className="text-slate-400 hover:text-indigo-600 transition">
                  <RotateCcw size={20} />
                </button>

                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 rounded-[20px] bg-gradient-to-tr from-violet-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-300 hover:scale-105 active:scale-95 transition-all"
                >
                  {isPlaying ? (
                    <Pause size={24} fill="currentColor" />
                  ) : (
                    <Play size={24} fill="currentColor" className="ml-1" />
                  )}
                </button>

                <button className="text-slate-400 hover:text-rose-500 transition">
                  <Heart size={20} />
                </button>
              </div>

              <span className="text-[10px] font-bold text-slate-400 w-8 text-right">
                08:30
              </span>
            </div>
          </div>
        </div>

        {/* --- INSTRUMENT GRID (Glass Cards) --- */}
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-5 h-10">
            {showSearch ? (
              <div className="flex-1 glass-card h-full flex items-center px-4 rounded-xl animate-in fade-in zoom-in-95">
                <Search size={16} className="text-slate-400 mr-2" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Find instrument..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent outline-none text-sm text-slate-700"
                />
                <button
                  onClick={() => {
                    setShowSearch(false);
                    setSearchQuery("");
                  }}
                  className="bg-slate-100 rounded-full p-1 text-slate-500"
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-slate-800">
                  Instruments
                </h3>
                <button
                  onClick={() => setShowSearch(true)}
                  className="w-10 h-10 rounded-xl glass-card text-slate-600 flex items-center justify-center hover:bg-white/60 transition"
                >
                  <Search size={18} />
                </button>
              </>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {filteredInstruments.map((item, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/instrument/${item.name}`)}
                className={`${item.grid} relative h-[150px] rounded-[28px] overflow-hidden cursor-pointer glass-card hover:border-white/80 hover:bg-white/50 transition-all duration-300 group`}
              >
                {/* Gradient Background Layer */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-40`}
                ></div>

                {/* Background Image Layer (Subtle holographic effect) */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay transition-transform duration-500 group-hover:scale-110"
                />

                {/* Abstract Shape */}
                {item.shape}

                {/* Content */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <div className="w-9 h-9 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-sm text-slate-700">
                      {item.icon}
                    </div>
                    <div className="flex items-center gap-1 bg-white/40 px-2 py-1 rounded-lg backdrop-blur-sm border border-white/30">
                      <Star
                        size={10}
                        className="text-amber-400"
                        fill="currentColor"
                      />
                      <span className="text-slate-600 text-[10px] font-bold">
                        {item.rating}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h4 className={`text-lg font-bold ${item.textColor}`}>
                      {item.name}
                    </h4>
                    <p className="text-[10px] font-bold uppercase tracking-wider opacity-60 text-slate-600">
                      {item.type}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- DASHBOARD (Glassmorphism) --- */}
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-slate-800 mb-5">Dashboard</h3>

          <div className="grid grid-cols-2 gap-4">
            {/* Stats: Practice Time */}
            <div className="row-span-2 glass-card p-5 rounded-[28px] flex flex-col justify-between relative overflow-hidden bg-white/40">
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center mb-3">
                  <Clock size={20} />
                </div>
                <p className="text-slate-500 text-xs font-bold uppercase">
                  Practice
                </p>
                <p className="text-3xl font-black text-slate-800 mt-1">
                  42
                  <span className="text-lg text-slate-400 font-medium">h</span>
                </p>
              </div>

              {/* Bar Chart Visual */}
              <div className="flex items-end gap-1 h-16 mt-4">
                {[40, 60, 30, 80, 50].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-orange-300/50 rounded-t-sm backdrop-blur-sm"
                    style={{ height: `${h}%` }}
                  ></div>
                ))}
              </div>
            </div>

            {/* Stats: Streak */}
            <div className="p-5 rounded-[28px] shadow-lg text-white flex flex-col justify-between relative overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl"></div>
              <p className="text-slate-400 text-[10px] uppercase font-bold relative z-10">
                Streak
              </p>
              <div className="relative z-10">
                <p className="text-2xl font-bold">12 Days</p>
              </div>
              <div className="absolute top-4 right-4 text-yellow-400 opacity-80">
                <Zap size={24} fill="currentColor" />
              </div>
            </div>

            {/* Stats: Score */}
            <div className="glass-card p-5 rounded-[28px] flex flex-col justify-between relative bg-white/40">
              <div>
                <p className="text-slate-500 text-[10px] font-bold uppercase">
                  Avg. Score
                </p>
                <p className="text-2xl font-black text-slate-800">98%</p>
              </div>
              <div className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <TrendingUp size={16} />
              </div>
            </div>
          </div>

          {/* Achievement Banner */}
          <div className="mt-4 glass-panel p-1.5 rounded-[28px] shadow-sm mb-8">
            <div className="bg-gradient-to-r from-white/80 to-white/40 rounded-[24px] p-4 flex items-center gap-4">
              <div className="bg-white p-3 rounded-2xl shadow-sm text-yellow-500">
                <Trophy size={24} fill="currentColor" />
              </div>
              <div className="flex-1">
                <p className="text-slate-800 font-bold text-sm">New Badge!</p>
                <p className="text-slate-500 text-xs">"Master of Rhythms"</p>
              </div>
              <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800 transition">
                Claim
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
