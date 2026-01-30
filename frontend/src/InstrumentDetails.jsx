import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Star, Lock, Clock, BookOpen, ShieldCheck
} from 'lucide-react';

export default function InstrumentDetails() {
  const { name } = useParams(); // Gets "sitar", "tabla", etc.
  const navigate = useNavigate();

  // --- MOCK DATA ---
  const courseData = {
    title: name ? name.charAt(0).toUpperCase() + name.slice(1) + " Masterclass" : "Instrument Masterclass",
    instructor: "Maestro Rajesh Kumar",
    rating: 4.9,
    students: "3.5k enrolled",
    price: "₹4,999",
    originalPrice: "₹9,999",
    description: `Embark on a journey to master the ${name}. This comprehensive course takes you from absolute beginner fundamentals to advanced compositions.`,
    image: "https://images.unsplash.com/photo-1580136579312-94651dfd596d?q=80&w=800&auto=format&fit=crop",
    curriculum: [
      { title: "Module 1: Introduction & Posture", duration: "45m", locked: true },
      { title: "Module 2: Basic Tuning & Notes", duration: "1h 10m", locked: true },
      { title: "Module 3: First Raga (Yaman)", duration: "2h 30m", locked: true },
      { title: "Module 4: Rhythm & Taal Basics", duration: "1h 45m", locked: true },
      { title: "Module 5: Advanced Compositions", duration: "3h 00m", locked: true },
    ]
  };

  // --- HANDLER FOR ENROLLMENT ---
  const handleEnroll = () => {
    // Navigate to courses page and pass the instrument name in 'state'
    navigate('/courses', { state: { enrollIn: name } });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 pb-32 relative">
      
      {/* 1. HERO IMAGE HEADER */}
      <div className="relative h-[300px] w-full">
        <img src={courseData.image} className="w-full h-full object-cover" alt={name} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent"></div>
        
        <button 
          onClick={() => navigate(-1)} 
          className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="absolute bottom-0 left-0 p-6">
           <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-2 inline-block shadow-sm">Premium Course</span>
           <h1 className="text-3xl font-black text-white leading-tight mb-2">{courseData.title}</h1>
           <p className="text-slate-300 text-sm font-medium">By {courseData.instructor}</p>
        </div>
      </div>

      {/* 2. COURSE DETAILS */}
      <div className="px-6 pt-6 rounded-t-[2rem] -mt-6 bg-[#F8FAFC] relative z-0">
        
        {/* Price Block */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 mb-6 flex justify-between items-center">
           <div className="flex flex-col">
              <div className="flex items-center gap-2">
                 <span className="text-2xl font-black text-slate-900">{courseData.price}</span>
                 <span className="text-sm text-slate-400 line-through font-medium">{courseData.originalPrice}</span>
              </div>
              <span className="text-xs text-green-600 font-bold">50% Off Limited Time</span>
           </div>
           <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-yellow-500 mb-1">
                 <Star size={16} fill="currentColor"/>
                 <span className="text-slate-800 font-bold">{courseData.rating}</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">{courseData.students}</span>
           </div>
        </div>

        {/* Highlights */}
        <div className="flex justify-between mb-6 px-2">
           <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center"><Clock size={20}/></div>
              <span className="text-xs font-bold text-slate-600">8+ Hours</span>
           </div>
           <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center"><BookOpen size={20}/></div>
              <span className="text-xs font-bold text-slate-600">5 Modules</span>
           </div>
           <div className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center"><ShieldCheck size={20}/></div>
              <span className="text-xs font-bold text-slate-600">Certificate</span>
           </div>
        </div>

        {/* Description */}
        <div className="mb-8">
           <h3 className="font-bold text-lg mb-2 text-slate-900">What you'll learn</h3>
           <p className="text-slate-500 text-sm leading-relaxed">{courseData.description}</p>
        </div>

        {/* Syllabus */}
        <div>
           <h3 className="font-bold text-lg mb-4 text-slate-900">Course Syllabus</h3>
           <div className="space-y-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-50">
              {courseData.curriculum.map((item, idx) => (
                 <div key={idx} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100 opacity-70">
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center flex-shrink-0">
                       <Lock size={18}/>
                    </div>
                    <div className="flex-1">
                       <h4 className="font-bold text-slate-700 text-sm">{item.title}</h4>
                       <p className="text-xs text-slate-400 flex items-center gap-1"><Clock size={10}/> {item.duration}</p>
                    </div>
                 </div>
              ))}
           </div>
        </div>

      </div>

      {/* 4. STICKY ENROLL BUTTON */}
      <div className="fixed bottom-[80px] left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 z-20 flex justify-center">
         <button 
           onClick={handleEnroll} // CLICK EVENT HERE
           className="w-full max-w-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-200/50 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform active:scale-95"
         >
            Enroll Now for {courseData.price}
         </button>
      </div>

    </div>
  );
}