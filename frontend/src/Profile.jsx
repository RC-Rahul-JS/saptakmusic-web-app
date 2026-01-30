import React, { useEffect, useState } from 'react';
import { 
  Settings, Award, BookOpen, Clock, ChevronRight, 
  LogOut, User, Bell, Shield, Zap, Crown, 
  Sparkles, LayoutDashboard // Added LayoutDashboard for the admin icon
} from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  
  // --- ADMIN CHECK LOGIC ---
  const currentUserEmail = localStorage.getItem('userEmail');
  const isAdmin = currentUserEmail === "rahulrc7089@gmail.com";

  // Mock Data
  const stats = [
    { label: "Vibes", value: "12", icon: Zap, color: "text-amber-500", bg: "bg-amber-100" },
    { label: "Courses", value: "3", icon: BookOpen, color: "text-violet-500", bg: "bg-violet-100" },
    { label: "Hours", value: "48", icon: Clock, color: "text-rose-500", bg: "bg-rose-100" },
  ];

  const courses = [
    {
      id: 1,
      title: "Sitar Masterclass",
      instructor: "Pt. Ravi Shankar",
      progress: 75,
      image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80",
      theme: "from-orange-200 via-rose-200 to-pink-200",
      barColor: "bg-gradient-to-r from-orange-400 to-rose-400"
    },
    {
      id: 2,
      title: "Vocal Riyaaz",
      instructor: "S. Devi",
      progress: 30,
      image: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800&auto=format&fit=crop",
      theme: "from-purple-200 via-violet-200 to-indigo-200",
      barColor: "bg-gradient-to-r from-violet-400 to-indigo-400"
    }
  ];

  const [user, setUser] = useState({
    name: '',
    email: '',
    picture: '',
  });

  const fetchProfile = async () => {
    try {
      if (!currentUserEmail) {
        console.error('❌ Email not found in localStorage');
        return;
      }

      const response = await axios.get(
        'http://localhost:5000/api/user/profile',
        {
          params: { email: currentUserEmail },
        }
      );

      setUser(response.data.user);
    } catch (error) {
      console.error('❌ Error fetching profile:', error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  return (
    <>
      <style>{`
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
        .admin-gradient {
            background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
        }
      `}</style>

      {/* Main Container */}
      <div className="min-h-screen pb-32 pt-8 px-6 w-full max-w-md mx-auto font-sans bg-mesh text-slate-800 relative overflow-hidden animate-in fade-in duration-700">
        
        {/* Floating Orbs (Background) */}
        <div className="absolute top-[-10%] right-[-20%] w-96 h-96 bg-indigo-300/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[20%] left-[-20%] w-80 h-80 bg-pink-300/30 rounded-full blur-3xl pointer-events-none"></div>

        {/* --- 1. HEADER SECTION --- */}
        <div className="relative flex flex-col items-center mb-8 z-10">
           
           {/* Settings Button */}
           <button className="absolute top-0 right-0 p-2.5 glass-card rounded-xl text-slate-600 hover:bg-white/60 transition-all hover:scale-105 active:scale-95">
              <Settings size={20} />
           </button>

           {/* Profile Image with Glow */}
           <div className="relative group cursor-pointer mb-4">
              <div className="absolute -inset-1 bg-gradient-to-tr from-violet-500 to-fuchsia-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
              <div className="w-28 h-28 rounded-full p-1 bg-white/40 backdrop-blur-sm relative z-10">
               <img
                  src={user.picture || `https://ui-avatars.com/api/?name=${user.name || 'User'}&background=random`}
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              
              {/* ADMIN BADGE (On Avatar) */}
              {isAdmin && (
                  <div className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full border-2 border-white shadow-lg z-20" title="Super Admin">
                      <Shield size={14} fill="currentColor" />
                  </div>
              )}
           </div>

           {/* Name & Bio */}
           <div className="text-center">
              <h1 className="text-3xl font-light text-slate-800">
                <span className="font-bold">{user.name || "Loading..."}</span>
              </h1>
              <div className="flex items-center justify-center gap-1 mt-1">
                 <Sparkles size={12} className="text-amber-500"/>
                 <p className="text-xs font-bold text-slate-500 tracking-wide uppercase">{user.email}</p>
              </div>
           </div>
        </div>

        {/* --- 2. STATS ROW (Glass Cards) --- */}
        <div className="flex items-center gap-3 mb-8 relative z-10">
           {stats.map((stat, i) => (
              <div key={i} className="flex-1 glass-card p-3 rounded-2xl flex flex-col items-center gap-1 hover:bg-white/50 transition duration-300">
                 <div className={`w-8 h-8 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-1`}>
                    <stat.icon size={16} fill="currentColor" className="opacity-80"/>
                 </div>
                 <span className="text-xl font-black text-slate-800">{stat.value}</span>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
              </div>
           ))}
        </div>

        {/* --- 3. ADMIN PANEL BUTTON (Visible Only to Admin) --- */}
        {isAdmin && (
            <div className="mb-8 relative z-10 animate-pulse-slow">
                <div className="flex justify-between items-center mb-2 px-1">
                    <h2 className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Admin Control</h2>
                </div>
                <button 
                    onClick={() => navigate('/admin')}
                    className="w-full relative overflow-hidden rounded-[24px] p-1 group transition-transform active:scale-95"
                >
                    <div className="absolute inset-0 admin-gradient opacity-90 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative bg-white/10 backdrop-blur-md rounded-[20px] p-4 flex items-center justify-between border border-white/20">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white shadow-inner">
                                <LayoutDashboard size={24} />
                            </div>
                            <div className="text-left text-white">
                                <h3 className="font-bold text-lg leading-tight">Admin Dashboard</h3>
                                <p className="text-indigo-100 text-xs font-medium">Manage Courses & Users</p>
                            </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:translate-x-1 transition-transform">
                            <ChevronRight size={18} />
                        </div>
                    </div>
                </button>
            </div>
        )}

        {/* --- 4. CURRENTLY LEARNING --- */}
        <div className="mb-8 relative z-10">
           <div className="flex justify-between items-center mb-4 px-1">
              <h2 className="text-lg font-bold text-slate-800">Continue Learning</h2>
              <button className="text-xs font-bold text-violet-600 hover:text-violet-700 transition">View All</button>
           </div>
           
           <div className="space-y-4">
              {courses.map((course) => (
                 <div key={course.id} className="relative overflow-hidden glass-card p-3 rounded-[24px] flex items-center gap-4 group hover:scale-[1.02] transition-transform duration-300 cursor-pointer">
                    <div className={`absolute inset-0 bg-gradient-to-r ${course.theme} opacity-30`}></div>
                    
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                       <img src={course.image} className="w-full h-full object-cover" alt="" />
                    </div>

                    <div className="flex-1 relative z-10">
                       <h3 className="font-bold text-slate-800 text-sm mb-0.5">{course.title}</h3>
                       <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">{course.instructor}</p>
                       
                       <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-white/50 rounded-full overflow-hidden backdrop-blur-sm">
                             <div className={`h-full ${course.barColor} rounded-full`} style={{ width: `${course.progress}%` }}></div>
                          </div>
                          <span className="text-[10px] font-bold text-slate-600">{course.progress}%</span>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* --- 5. MENU / SETTINGS (Glass Panel) --- */}
        <div className="relative z-10">
           <h2 className="text-lg font-bold text-slate-800 mb-4 px-1">General</h2>
           
           <div className="glass-panel rounded-[28px] overflow-hidden p-2 shadow-sm">
              <div className="space-y-1">
                 <MenuItem icon={User} label="Account Details" />
                 <MenuItem icon={Bell} label="Notifications" badge="2" />
                 <MenuItem icon={Award} label="Achievements" />
                 <MenuItem icon={Crown} label="Premium Plan" isPremium />
              </div>
              
              <div className="h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent mx-4 my-2"></div>
              
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-red-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-100 transition-colors">
                    <LogOut size={18} />
                  </div>
                  <span className="font-bold text-sm text-red-500">Log Out</span>
                </div>
              </button>
           </div>
        </div>
      
      </div>
    </>
  );
}

// Helper Component for Menu Items
const MenuItem = ({ icon: Icon, label, badge, isPremium }) => (
  <button className="w-full flex items-center justify-between p-3.5 rounded-2xl hover:bg-white/50 transition-colors group">
     <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors shadow-sm
           ${isPremium ? 'bg-gradient-to-br from-amber-100 to-yellow-100 text-amber-600' : 'bg-white text-slate-600'}
        `}>
           <Icon size={18} />
        </div>
        <span className="font-bold text-slate-700 text-sm">{label}</span>
     </div>
     <div className="flex items-center gap-2">
        {badge && (
           <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm shadow-rose-200">
              {badge}
           </span>
        )}
        <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
     </div>
  </button>
);