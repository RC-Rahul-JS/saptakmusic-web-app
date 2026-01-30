import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Play, Pause, Lock, ChevronLeft, 
  MoreVertical, Star, Search, 
  Clock, Zap, ShieldCheck, Headphones, FileText // Added FileText
} from 'lucide-react';

// --- DATA (Enhanced with Visual Themes from Home.jsx) ---
const INITIAL_COURSES = [
  {
    id: 101,
    title: "Sitar Mastery",
    instructor: "Pt. Ravi Shankar",
    category: "Strings",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&auto=format&fit=crop&q=80",
    theme: "from-orange-200 via-rose-200 to-pink-200",
    textColor: "text-rose-900",
    progressColor: "bg-rose-500",
    enrolled: true,
    progress: 62, 
    price: "₹4,999",
    lessons: [
      { id: 1, title: "Raga Yaman Intro", duration: "05:20", status: "completed", hasNotes: true },
      { id: 2, title: "Posture & Form", duration: "08:15", status: "completed", hasNotes: true },
      { id: 3, title: "The Da-Ra Stroke", duration: "12:30", status: "playing", hasNotes: false },
      { id: 4, title: "Meend Technique", duration: "15:00", status: "locked", hasNotes: true },
      { id: 5, title: "Jhala Speed", duration: "10:45", status: "locked", hasNotes: false },
    ]
  },
  {
    id: 102,
    title: "Tabla Beats",
    instructor: "Ustad Zakir H.",
    category: "Percussion",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&auto=format&fit=crop&q=80",
    theme: "from-stone-200 via-amber-100 to-orange-100",
    textColor: "text-amber-900",
    progressColor: "bg-amber-600",
    enrolled: true,
    progress: 15,
    price: "₹3,999",
    lessons: [
        { id: 1, title: "Basic Bols", duration: "05:00", status: "completed", hasNotes: true },
        { id: 2, title: "Bayan Modulation", duration: "10:00", status: "playing", hasNotes: true },
    ]
  },
  {
    id: 103,
    title: "Bansuri Flute",
    instructor: "Pt. Hariprasad C.",
    category: "Wind",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&auto=format&fit=crop&q=80",
    theme: "from-emerald-100 via-teal-100 to-cyan-100",
    textColor: "text-teal-900",
    progressColor: "bg-teal-500",
    enrolled: false,
    progress: 0,
    price: "₹1,999",
    lessons: [
      { id: 1, title: "Blowing Technique", duration: "05:00", status: "locked", hasNotes: true },
    ] 
  },
  {
    id: 104,
    title: "Harmonium",
    instructor: "Smt. Kaushiki C.",
    category: "Keys",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=800&auto=format&fit=crop&q=80",
    theme: "from-yellow-100 via-amber-100 to-lime-100",
    textColor: "text-yellow-900",
    progressColor: "bg-yellow-600",
    enrolled: false,
    progress: 0,
    price: "₹2,499",
    lessons: [
      { id: 1, title: "Melody Basics", duration: "08:00", status: "locked", hasNotes: true },
    ]
  }
];

export default function Courses() {
  const [allCourses, setAllCourses] = useState(INITIAL_COURSES);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle Enrollment logic from Home page navigation
  useEffect(() => {
    if (location.state && location.state.enrollIn) {
        const instrumentName = location.state.enrollIn.toLowerCase();
        setAllCourses(prevCourses => {
            return prevCourses.map(course => {
                if (course.title.toLowerCase().includes(instrumentName) || 
                    course.category.toLowerCase().includes(instrumentName)) {
                    const updatedCourse = { ...course, enrolled: true };
                    setSelectedCourse(updatedCourse); // Auto open
                    return updatedCourse;
                }
                return course;
            });
        });
    }
  }, [location]);

  return (
    <>
      {/* Reusing the EXACT CSS from Home.jsx */}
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
        .glass-dark {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
        }
      `}</style>

      {/* Main Container matching Home.jsx */}
      <div className="pb-32 pt-8 px-6 w-full max-w-md mx-auto min-h-screen font-sans bg-mesh text-slate-800 relative overflow-hidden">
        
        {/* Floating Orbs (Background) */}
        <div className="absolute top-[-10%] left-[-20%] w-96 h-96 bg-purple-300/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[-20%] w-80 h-80 bg-cyan-300/30 rounded-full blur-3xl pointer-events-none"></div>

        {selectedCourse ? (
             <CourseDetailView 
               course={selectedCourse} 
               onBack={() => setSelectedCourse(null)} 
             />
          ) : (
             <CourseListView allCourses={allCourses} onSelectCourse={setSelectedCourse} />
          )}
      </div>
    </>
  );
}

// ==========================================
// VIEW 1: LIST VIEW (Holographic Cards)
// ==========================================
function CourseListView({ allCourses, onSelectCourse }) {
  const enrolledCourses = allCourses.filter(c => c.enrolled);
  const otherCourses = allCourses.filter(c => !c.enrolled);

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header */}
      <div className="flex justify-between items-center pt-2 relative z-10">
        <div>
           <p className="text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-1">My Library</p>
           <h1 className="text-3xl font-light text-slate-800">
             Your <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">Courses</span>
           </h1>
        </div>
        <div className="w-12 h-12 rounded-full glass-panel p-1 shadow-sm">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" alt="profile" className="w-full h-full rounded-full bg-slate-100" />
        </div>
      </div>

      {/* Search Bar (Glass) */}
      <div className="glass-card h-12 flex items-center px-4 rounded-xl relative z-10">
         <Search size={18} className="text-slate-400 mr-3" />
         <input 
           type="text" placeholder="Find next lesson..." 
           className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400"
         />
      </div>

      {/* --- IN PROGRESS SECTION (Horizontal Scroll) --- */}
      {enrolledCourses.length > 0 && (
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-4">
              <Clock size={16} className="text-violet-500"/>
              <h3 className="text-lg font-bold text-slate-800">In Progress</h3>
           </div>
           
           <div className="flex flex-col gap-4">
             {enrolledCourses.map((course) => (
                <div 
                  key={course.id}
                  onClick={() => onSelectCourse(course)}
                  className="relative h-32 rounded-[28px] overflow-hidden glass-card cursor-pointer group hover:scale-[1.02] transition-transform duration-300"
                >
                   {/* Background Gradient */}
                   <div className={`absolute inset-0 bg-gradient-to-r ${course.theme} opacity-30`}></div>
                   
                   <div className="absolute inset-0 p-5 flex items-center gap-4 z-10">
                       {/* Course Image Avatar */}
                       <div className="w-20 h-20 rounded-2xl shadow-sm overflow-hidden flex-shrink-0 border-2 border-white/50">
                          <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                       </div>

                       {/* Info */}
                       <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                             <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white/40 px-2 py-0.5 rounded-md">{course.category}</span>
                             <div className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center text-violet-600 shadow-sm">
                                 <Play size={14} fill="currentColor" className="ml-0.5"/>
                             </div>
                          </div>
                          <h4 className={`text-lg font-bold ${course.textColor} leading-tight mb-2`}>{course.title}</h4>
                          
                          {/* Custom Glass Progress Bar */}
                          <div className="w-full h-1.5 bg-white/40 rounded-full overflow-hidden">
                             <div className={`h-full ${course.progressColor} rounded-full`} style={{width: `${course.progress}%`}}></div>
                          </div>
                          <div className="flex justify-between mt-1">
                             <span className="text-[10px] text-slate-500 font-bold">{course.progress}% Complete</span>
                          </div>
                       </div>
                   </div>
                </div>
             ))}
           </div>
        </div>
      )}

      {/* --- BROWSE ALL SECTION --- */}
      <div className="relative z-10">
         <div className="flex items-center gap-2 mb-4">
            <Zap size={16} className="text-amber-500"/>
            <h3 className="text-lg font-bold text-slate-800">Explore More</h3>
         </div>

         <div className="grid grid-cols-2 gap-4">
            {otherCourses.map((course) => (
               <div 
                 key={course.id}
                 onClick={() => onSelectCourse(course)}
                 className="glass-card p-4 rounded-[24px] flex flex-col justify-between h-[180px] relative overflow-hidden group hover:bg-white/50 transition-colors"
               >
                   <div className="flex justify-between items-start z-10">
                      <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center shadow-sm text-slate-700">
                         <ShieldCheck size={18} />
                      </div>
                      <div className="bg-white/40 px-2 py-1 rounded-lg backdrop-blur-sm border border-white/30">
                        <span className="text-xs font-bold text-slate-600">{course.price}</span>
                      </div>
                   </div>

                   <img 
                     src={course.image} alt={course.title}
                     className="absolute -bottom-4 -right-4 w-32 h-32 object-cover rounded-full opacity-20 group-hover:scale-110 transition-transform duration-500" 
                   />

                   <div className="z-10 mt-auto">
                      <h4 className="text-md font-bold text-slate-800 leading-tight">{course.title}</h4>
                      <p className="text-[10px] font-bold text-slate-500 uppercase mt-1">{course.instructor}</p>
                   </div>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
}

// ==========================================
// VIEW 2: DETAIL OVERLAY (Glass Panel)
// ==========================================
function CourseDetailView({ course, onBack }) {
  const navigate = useNavigate();

  // Handle Navigation to Lesson Player
  // mode can be 'video' or 'notes'
  const handleOpenLesson = (lesson, mode) => {
    if (!course.enrolled && lesson.status === 'locked') {
      alert("Please unlock the course first.");
      return;
    }
    
    // Navigate to the dynamic route
    navigate(`/lesson/${course.id}/${lesson.id}`, { 
      state: { 
        lessonData: lesson,
        courseData: course,
        initialMode: mode // Pass 'video' or 'notes'
      } 
    });
  };

  return (
    <div className="relative h-full flex flex-col animate-in slide-in-from-bottom-10 duration-500">
       
       {/* Top Nav */}
       <div className="flex justify-between items-center mb-6 relative z-10">
          <button onClick={onBack} className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-700 hover:bg-white/60 transition">
             <ChevronLeft size={20} />
          </button>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Course Details</p>
          <button className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-700 hover:bg-white/60 transition">
             <MoreVertical size={20} />
          </button>
       </div>

       {/* Hero Card */}
       <div className={`relative h-64 rounded-[32px] overflow-hidden shadow-xl mb-6 flex-shrink-0`}>
           <img src={course.image} alt={course.title} className="absolute inset-0 w-full h-full object-cover" />
           <div className={`absolute inset-0 bg-gradient-to-t ${course.theme} opacity-80 mix-blend-multiply`}></div>
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
           
           <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                 <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/10">
                    {course.category}
                 </span>
                 <div className="flex items-center gap-1 text-xs font-bold text-amber-300">
                    <Star size={12} fill="currentColor"/> {course.rating}
                 </div>
              </div>
              <h2 className="text-3xl font-light mb-1">{course.title}</h2>
              <p className="text-sm text-white/80 font-medium opacity-90">By {course.instructor}</p>
           </div>
       </div>

       {/* Module List (Glass Panel) */}
       <div className="flex-1 glass-panel rounded-t-[32px] rounded-b-[32px] -mx-2 p-6 overflow-y-auto shadow-inner border-white/60 relative">
           
           <div className="flex justify-between items-end mb-6">
              <div>
                 <h3 className="text-xl font-bold text-slate-800">Modules</h3>
                 <p className="text-xs text-slate-500 font-bold">{course.lessons.length} Lessons • 1h 20m Total</p>
              </div>
              
              {course.enrolled ? (
                  <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg hover:bg-slate-800 transition flex items-center gap-2">
                    <Play size={14} fill="currentColor"/> Resume
                  </button>
              ) : (
                  <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition flex items-center gap-2">
                    Unlock {course.price}
                  </button>
              )}
           </div>

           <div className="space-y-3">
              {course.lessons.map((lesson, idx) => {
                 const isLocked = !course.enrolled && lesson.status === 'locked';
                 const isActive = lesson.status === 'playing';

                 return (
                    <div 
                      key={lesson.id}
                      className={`
                        relative p-3 rounded-[24px] border border-white/50 flex items-center justify-between transition-all
                        ${isLocked ? 'bg-gray-50/50 opacity-60 grayscale' : 'bg-white/30 hover:bg-white/40'}
                        ${isActive ? 'border-violet-300 bg-white/60 shadow-sm' : ''}
                      `}
                    >
                        {/* LEFT: Info */}
                        <div className="flex items-center gap-3 flex-1">
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm flex-shrink-0 ${isActive ? 'bg-violet-500 text-white' : 'bg-white/50 text-slate-400'}`}>
                                 {isLocked ? <Lock size={14}/> : <span className="font-bold text-xs">{lesson.id}</span>}
                             </div>
                             <div>
                                 <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{lesson.title}</h4>
                                 <p className="text-[10px] text-slate-500 font-bold flex items-center gap-1">
                                     <Clock size={10}/> {lesson.duration}
                                 </p>
                             </div>
                        </div>

                        {/* RIGHT: Split Buttons (Notes & Play) */}
                        <div className="flex items-center gap-2 pl-2">
                             {/* NOTES BUTTON */}
                             <button 
                                onClick={(e) => { e.stopPropagation(); handleOpenLesson(lesson, 'notes'); }}
                                disabled={isLocked || !lesson.hasNotes}
                                className={`
                                    w-10 h-10 rounded-xl flex items-center justify-center transition-all
                                    ${!lesson.hasNotes ? 'opacity-20 cursor-not-allowed' : ''}
                                    ${isLocked ? 'cursor-not-allowed' : 'bg-white hover:bg-indigo-50 text-indigo-500 shadow-sm border border-indigo-100'}
                                `}
                             >
                                <FileText size={16} />
                             </button>

                             {/* PLAY BUTTON */}
                             <button 
                                onClick={(e) => { e.stopPropagation(); handleOpenLesson(lesson, 'video'); }}
                                disabled={isLocked}
                                className={`
                                    w-10 h-10 rounded-xl flex items-center justify-center transition-all text-white shadow-md
                                    ${isLocked ? 'bg-slate-300 cursor-not-allowed' : 'bg-violet-600 hover:bg-violet-700 active:scale-90'}
                                `}
                             >
                                <Play size={16} fill="currentColor" />
                             </button>
                        </div>
                    </div>
                 );
              })}
           </div>
       </div>
    </div>
  );
}