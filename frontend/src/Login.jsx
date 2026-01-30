import React, { useState } from 'react';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Music2
} from 'lucide-react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6 font-sans">
      
      {/* Main Card Container */}
      <div className="w-full max-w-md bg-white rounded-[40px] shadow-2xl shadow-stone-200 overflow-hidden relative animate-fade-in">
        
        {/* 1. HERO IMAGE HEADER */}
        <div className="relative h-64 bg-stone-900">
          <img 
            src="https://images.unsplash.com/photo-1596200270535-61bd1d84f937?q=80&w=800&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-60"
            alt="Background" 
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white"></div>
          
          {/* Logo / Brand */}
          <div className="absolute top-8 left-8">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 mb-4">
              <Music2 size={24} className="text-white" />
            </div>
            <p className="text-stone-300 text-xs font-bold tracking-[0.2em] uppercase mb-1">Morning Practice</p>
            <h1 className="text-3xl font-bold text-white shadow-sm">Welcome Back</h1>
          </div>
        </div>

        {/* 2. FORM SECTION */}
        <div className="px-8 pb-10 pt-2 relative">
          
          <p className="text-stone-500 mb-8 text-sm">
            Enter your details to continue your musical journey.
          </p>

          <form className="flex flex-col gap-5">
            
            {/* Email Input */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-stone-900 uppercase tracking-wide ml-3">Email Address</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-orange-500 transition-colors">
                  <Mail size={20} />
                </div>
                <input 
                  type="email" 
                  placeholder="rahul@example.com"
                  className="w-full bg-stone-50 border border-stone-100 text-stone-800 text-sm rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all placeholder:text-stone-300 font-medium"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1">
              <div className="flex justify-between items-center ml-3 mr-1">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wide">Password</label>
                <a href="#" className="text-[10px] font-bold text-orange-500 hover:text-orange-600">Forgot?</a>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-orange-500 transition-colors">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full bg-stone-50 border border-stone-100 text-stone-800 text-sm rounded-2xl py-4 pl-12 pr-12 outline-none focus:border-orange-300 focus:bg-white focus:ring-4 focus:ring-orange-100 transition-all placeholder:text-stone-300 font-medium"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button className="mt-4 w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-4 rounded-2xl shadow-xl shadow-stone-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
              Start Practice 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform text-orange-400" />
            </button>

          </form>

          {/* 3. SOCIAL / SIGNUP */}
          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-stone-100"></div>
              <span className="flex-shrink mx-4 text-stone-300 text-xs font-bold uppercase">Or continue with</span>
              <div className="flex-grow border-t border-stone-100"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <button className="flex items-center justify-center gap-2 py-3 border border-stone-200 rounded-xl hover:bg-stone-50 transition-colors">
                <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                <span className="text-sm font-bold text-stone-600">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border border-stone-200 rounded-xl hover:bg-stone-50 transition-colors">
                 <img src="https://www.svgrepo.com/show/512317/github-142.svg" className="w-5 h-5 opacity-80" alt="GitHub" />
                <span className="text-sm font-bold text-stone-600">Github</span>
              </button>
            </div>
            
            <p className="text-center mt-8 text-sm text-stone-500 font-medium">
              New here? <a href="#" className="text-orange-500 font-bold hover:underline">Create an account</a>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;