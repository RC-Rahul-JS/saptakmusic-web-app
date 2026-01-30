import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { Music2, Sparkles, ShieldCheck } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    const token = credentialResponse.credential;
    try {
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token }),
      });

      const data = await response.json();

      if (data.status === 'ok') {
        localStorage.setItem('userEmail', data.user.email);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userPhoto', data.user.picture);
        navigate('/'); 
      } else {
        alert("Login Failed: " + data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Server error. Please try again later.");
    }
  };

  return (
    <>
      {/* 1. CUSTOM ANIMATIONS & STYLES */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-delayed { animation: float 8s ease-in-out infinite 1s; }
        .animate-fade-up { animation: fade-up 0.8s ease-out forwards; }
        
        .glass-card {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.8);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.15);
        }
      `}</style>

      {/* 2. MAIN CONTAINER WITH ANIMATED BACKGROUND */}
      <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center p-4 bg-[#Fdfbfc]">
        
        {/* Animated Background Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float-delayed"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>

        {/* 3. THE GLASS LOGIN CARD */}
        <div className="glass-card w-full max-w-[400px] rounded-[3rem] overflow-hidden relative z-10 animate-fade-up">
          
          {/* Header Image Area */}
          <div className="relative h-64 w-full">
            <img 
              src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Music"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
            
            {/* Floating Logo Badge */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
               <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center rotate-3 border-4 border-white/50">
                  <Music2 size={36} className="text-violet-600" />
               </div>
            </div>
          </div>

          {/* Login Content Area */}
          <div className="pt-16 pb-12 px-8 text-center">
            
            <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
              Saptak
            </h2>
            <p className="text-slate-500 font-medium text-sm mb-8 leading-relaxed px-4">
              Your personal sanctuary for daily music practice and mastery.
            </p>

            {/* Google Button Container */}
            <div className="relative flex justify-center mb-8 group">
               {/* Glow Effect behind button */}
               <div className="absolute inset-2 bg-violet-400 blur-lg opacity-20 group-hover:opacity-40 transition duration-500 rounded-full"></div>
               
               <div className="relative bg-white p-1.5 rounded-full border border-slate-100 shadow-sm hover:shadow-md transition-all scale-100 hover:scale-[1.02] active:scale-[0.98]">
                 <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={() => console.log('Login Failed')}
                    useOneTap
                    type="standard"
                    theme="filled_black"
                    shape="pill"
                    size="large"
                    width="260"
                    text="continue_with"
                    logo_alignment="center"
                 />
               </div>
            </div>

            {/* Footer Trust Indicators */}
            <div className="flex items-center justify-center gap-6 opacity-60">
               <div className="flex flex-col items-center gap-1">
                  <ShieldCheck size={18} className="text-emerald-500"/>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Secure</span>
               </div>
               <div className="w-px h-8 bg-slate-200"></div>
               <div className="flex flex-col items-center gap-1">
                  <Sparkles size={18} className="text-amber-500"/>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Free</span>
               </div>
            </div>

          </div>
        </div>

        {/* Footer Credit (Optional) */}
        <div className="absolute bottom-6 text-center w-full">
           <p className="text-[10px] text-slate-400 font-medium">© 2025 Saptak Music. Designed with ❤️</p>
        </div>

      </div>
    </>
  );
};

export default Login;