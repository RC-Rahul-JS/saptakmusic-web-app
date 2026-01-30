import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, FileText, Play, Pause, List, X, Settings
} from 'lucide-react';

// --- YOUR NEW DATA SOURCE (UNCHANGED) ---
const API_DATA = {
  "_id": { "$oid": "6933eb0ba85e1259784b8193" },
  "title": "Tere Naam",
  "video": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "audio": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  "content": `<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>राग कल्याण (यमन) - संपूर्ण परिचय</title><script src="https://cdn.tailwindcss.com"></script><style>@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');body{font-family:'Inter',sans-serif;background-color:#f8f8f8;color:#1f2937}.section-card{background-color:#fff;border-left:4px solid #10b981;box-shadow:0 4px 6px -1px rgba(0,0,0,.1),0 2px 4px -2px rgba(0,0,0,.06);transition:transform .3s ease,box-shadow .3s ease}.section-card:hover{transform:translateY(-2px);box-shadow:0 10px 15px -3px rgba(16,185,129,.15),0 4px 6px -2px rgba(16,185,129,.08)}.notation-block{font-family:monospace;white-space:pre-wrap;background-color:#f3f4f6;color:#059669;border-radius:8px;padding:1rem;line-height:1.6;letter-spacing:.5px;overflow-x:auto}.accent-text{color:#059669}</style></head><body class="p-4 md:p-8"><div class="max-w-4xl mx-auto"><header class="text-center mb-10"><h1 class="text-5xl font-extrabold mb-2 accent-text">राग कल्याण (यमन)</h1><p class="text-xl text-gray-600">भारतीय शास्त्रीय संगीत</p></header><div class="section-card p-6 rounded-lg mb-8"><h2 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">राग परिचय</h2><div class="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3"><div class="space-y-1"><p class="font-semibold accent-text text-lg">थाट (Thaat):</p><p class="text-gray-700">कल्याण</p></div><div class="space-y-1"><p class="font-semibold accent-text text-lg">वादी स्वर (Vadi):</p><p class="text-gray-700">ग (Gandhar)</p></div><div class="space-y-1"><p class="font-semibold accent-text text-lg">संवादी स्वर (Samvadi):</p><p class="text-gray-700">नि (Nishad)</p></div><div class="space-y-1"><p class="font-semibold accent-text text-lg">वर्जित स्वर (Omitted):</p><p class="text-gray-700">कोई नहीं (None)</p></div><div class="space-y-1 col-span-2"><p class="font-semibold accent-text text-lg">जाति (Jaati):</p><p class="text-gray-700">संपूर्ण-संपूर्ण (Sampurna-Sampurna)</p></div><div class="space-y-1 col-span-2 sm:col-span-3"><p class="font-semibold accent-text text-lg">गायन-वादन समय (Time):</p><p class="text-gray-700">रात्रि का प्रथम प्रहर (First quarter of the night)</p></div><div class="space-y-1 col-span-2 sm:col-span-3"><p class="font-semibold accent-text text-lg">विशेष (Special Notes):</p><p class="text-gray-700">म́ (म तीव्र/Sharp Ma), शेष स्वर शुद्ध (rest of the notes are natural).</p></div></div></div><div class="section-card p-6 rounded-lg mb-8"><h2 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">आरोह - अवरोह - पकड़</h2><div class="space-y-3"><p class="text-xl font-medium"><span class="accent-text">आरोह (Ascent):</span><span class="text-gray-700">सं , रे , ग , म́ , ध , नि , सां</span></p><p class="text-xl font-medium"><span class="accent-text">अवरोह (Descent):</span><span class="text-gray-700">सां , नि , ध , प , म́ , ग , रे , सा</span></p><p class="text-xl font-medium"><span class="accent-text">पकड़ (Pakad):</span><span class="text-gray-700">नि रे ग रे सा , प म́ ग रे सा</span></p></div></div><div class="section-card p-6 rounded-lg mb-8"><h2 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">सरगम गीत की स्वरलिपि</h2><p class="text-sm text-gray-500 mb-4">ताल तीनताल (16 मात्रा). (म́ = तीव्र मध्यम)</p><div class="mb-6"><h3 class="text-2xl font-semibold accent-text mb-2">स्थायी (Sthayi)</h3><div class="notation-block"><p>प , म́ ग रे सा | ग , म́ रे सा | नि ध प म́ प | म́ प म́ ,</p><p>प , म́ ग रे ग | ग , म́ रे सा | प ध नि रे़ सां | नि ध प म́ ,</p><p>नि ध प म́ ग | रे सा , , , | , , , , | , , , ,</p></div></div><div><h3 class="text-2xl font-semibold accent-text mb-2">अंतरा (Antara)</h3><div class="notation-block"><p>सां , सां सां नि रे़ सां | नि सां रे़ सां नि | ध प म́ ग रे | नि ध प म́ प</p><p>नि ध प म́ ग रे | सा , , , | , , , , | , , , ,</p></div></div></div><div class="section-card p-6 rounded-lg"><h2 class="text-3xl font-bold mb-4 border-b border-gray-300 pb-2">आलाप (Elaboration)</h2><ol class="list-decimal list-inside space-y-2 text-gray-700 text-lg"><li>सा ... सा नि रे , ग रे ... सा , नि रे सा ...</li><li>नि रे ग म́ ग रे म́ ग ... रे ग रे सा ...</li><li>नि रे ग म́ प ... म́ ध प ... ध प म́ ग ... रे म́ ग ... रे सा ...</li><li>ग म́ ध नि ... ध नि सां ... ध नि सां रे़ सां ... नि रे़ सां ... ग म́ रे सा ...</li><li>सां ... नि ... ध नि ... ध प म́ ग ... प म́ ग ... रे नि रे सा ...</li></ol></div><footer class="text-center mt-10 text-gray-600 text-sm"><p>राग अध्ययन हेतु निर्मित। (Study guide created from image content.)</p></footer></div></body></html>`
};

// Helper for formatting time (mm:ss)
const formatTime = (seconds) => {
  if (!seconds) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export default function LessonPlayer() {
  const navigate = useNavigate();

  // --- State ---
  const [activeTab, setActiveTab] = useState('video');
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  
  // Audio state
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  
  // Speed Control (1, 1.5, 2)
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  
  // --- Refs for Media ---
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  // --- Speed Control Handler ---
  const toggleSpeed = () => {
    const speeds = [1, 1.5, 2];
    const nextSpeedIndex = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const newSpeed = speeds[nextSpeedIndex];
    setPlaybackSpeed(newSpeed);
    
    // Apply to both refs immediately
    if(audioRef.current) audioRef.current.playbackRate = newSpeed;
    if(videoRef.current) videoRef.current.playbackRate = newSpeed;
  };

  // --- Audio Control Logic ---
  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
      audioRef.current.playbackRate = playbackSpeed; // Ensure speed is set on play
    }
    setIsPlaying(!isPlaying);
  };

  const handleAudioTimeUpdate = () => {
    if (audioRef.current) {
      setAudioProgress(audioRef.current.currentTime);
    }
  };

  const handleAudioLoadedMetadata = () => {
    if (audioRef.current) {
      setAudioDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    setAudioProgress(newTime);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
  };

  // Ensure state syncs if audio ends naturally
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, []);

  // Pause audio if switching to video tab
  useEffect(() => {
    if (activeTab === 'video' && isPlaying && audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
    }
  }, [activeTab]);

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-slate-50 flex flex-col relative overflow-hidden">
        
        {/* --- GLOBAL STYLES --- */}
        <style>{`
            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            .animate-spin-slow { animation: spin-slow 10s linear infinite; }
            .animate-slide-up { animation: slideUp 0.3s ease-out forwards; }
            @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
            
            /* Custom Scrollbar for Notes */
            .custom-html-content h1 { font-size: 1.5rem; font-weight: 800; color: #1e293b; margin-bottom: 0.5rem; }
            .custom-html-content h2 { font-size: 1.25rem; font-weight: 700; margin-top: 1.5rem; margin-bottom: 0.5rem; color: #334155; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.25rem; }
            .custom-html-content h3 { font-size: 1rem; font-weight: 600; color: #059669; margin-top: 1rem; margin-bottom: 0.25rem; }
            .custom-html-content p { font-size: 0.95rem; color: #475569; line-height: 1.6; margin-bottom: 0.5rem; }
            .custom-html-content .section-card { background: white; border-radius: 16px; padding: 16px; margin-bottom: 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f1f5f9; }
            .custom-html-content .notation-block { background: #f0fdf4; color: #15803d; padding: 12px; border-radius: 8px; font-family: monospace; overflow-x: auto; white-space: nowrap; font-size: 0.85rem; }
            
            /* Custom Range Slider Styling */
            input[type=range] {
              -webkit-appearance: none;
              background: transparent;
            }
            input[type=range]::-webkit-slider-thumb {
              -webkit-appearance: none;
              height: 12px;
              width: 12px;
              border-radius: 50%;
              background: #4f46e5;
              margin-top: -4px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.3);
            }
            input[type=range]::-webkit-slider-runnable-track {
              width: 100%;
              height: 4px;
              cursor: pointer;
              background: #e2e8f0;
              border-radius: 2px;
            }
        `}</style>

        {/* --- HEADER --- */}
        <div className={`
            absolute top-0 left-0 right-0 z-40 px-4 py-3 flex justify-between items-center transition-all
            ${activeTab === 'notes' ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-gradient-to-b from-black/80 to-transparent text-white'}
        `}>
             <button onClick={() => navigate(-1)} className={`w-10 h-10 rounded-full flex items-center justify-center transition ${activeTab === 'notes' ? 'bg-slate-100 text-slate-600' : 'bg-white/20 text-white hover:bg-white/30'}`}>
                 <ChevronLeft size={22} />
             </button>
             <div className="text-center">
                 <h2 className={`font-bold text-[10px] uppercase tracking-widest ${activeTab === 'notes' ? 'text-slate-500' : 'text-white/70'}`}>Now Playing</h2>
                 <p className={`font-bold text-sm ${activeTab === 'notes' ? 'text-slate-800' : 'text-white'}`}>{API_DATA.title}</p>
             </div>
             <button 
                onClick={() => setShowPlaylist(true)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition ${activeTab === 'notes' ? 'bg-indigo-50 text-indigo-600' : 'bg-white/20 text-white hover:bg-white/30'}`}
             >
                 <List size={22} />
             </button>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 relative overflow-hidden bg-slate-50">
            {activeTab === 'video' ? (
                // ==========================
                // 1. VIDEO PLAYER VIEW 
                // ==========================
                <div className="w-full h-full bg-black flex items-center justify-center relative group">
                    <video 
                        ref={videoRef}
                        src={API_DATA.video} 
                        className="w-full h-full object-contain"
                        controls 
                        // ADDED: Disable download option in Chrome/Edge
                        controlsList="nodownload" 
                        // ADDED: Disable right click context menu
                        onContextMenu={(e) => e.preventDefault()}
                        poster="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800&q=80"
                    />
                    {/* Floating Speed Button for Video */}
                    <button 
                      onClick={toggleSpeed}
                      className="absolute top-20 right-4 bg-black/50 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20 z-50 hover:bg-black/70 transition"
                    >
                      {playbackSpeed}x Speed
                    </button>
                </div>
            ) : (
                // ==========================
                // 2. NOTES VIEW (Rendered HTML)
                // ==========================
                <div className="w-full h-full overflow-y-auto pt-20 pb-56 px-4 md:px-6 animate-in fade-in duration-300">
                    {/* Render the HTML content safely */}
                    <div 
                        className="custom-html-content pb-10"
                        dangerouslySetInnerHTML={{ __html: API_DATA.content }} 
                    />
                </div>
            )}
        </div>

        {/* --- BOTTOM CONTROLS --- */}
        <div className="bg-white border-t border-slate-100 z-50 rounded-t-[24px] shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
            
            {/* HIDDEN AUDIO ELEMENT */}
            <audio 
                ref={audioRef} 
                src={API_DATA.audio} 
                preload="auto" 
                onTimeUpdate={handleAudioTimeUpdate}
                onLoadedMetadata={handleAudioLoadedMetadata}
                onContextMenu={(e) => e.preventDefault()} // Disable right click
            />

            {/* AUDIO PLAYER UI (Only visible in Notes tab) */}
            {activeTab === 'notes' && (
                <div className="px-5 pt-4 pb-2">
                     {/* ADDED: Progress Slider */}
                     <div className="flex items-center gap-2 mb-3 text-xs text-slate-400 font-medium">
                        <span>{formatTime(audioProgress)}</span>
                        <input 
                            type="range" 
                            min="0" 
                            max={audioDuration || 0} 
                            value={audioProgress} 
                            onChange={handleSeek}
                            className="flex-1 h-1 bg-slate-200 rounded-full appearance-none cursor-pointer"
                        />
                        <span>{formatTime(audioDuration)}</span>
                     </div>

                     <div className="flex items-center gap-3 md:gap-4 mb-3">
                        <div className={`w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-100 shadow-md ${isPlaying ? 'animate-spin-slow' : ''}`}>
                           <img src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=200" alt="Cover" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{API_DATA.title} - Audio</h4>
                           <p className="text-xs text-slate-500 truncate">Listen while reading</p>
                        </div>
                        <div className="flex items-center gap-2">
                           {/* ADDED: Speed Button */}
                           <button 
                             onClick={toggleSpeed}
                             className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-md hover:bg-slate-200 transition"
                           >
                             {playbackSpeed}x
                           </button>

                           <button onClick={toggleAudio} className="w-10 h-10 bg-indigo-600 rounded-full text-white flex items-center justify-center shadow-lg active:scale-95 transition">
                              {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
                           </button>
                        </div>
                     </div>
                </div>
            )}

            {/* TAB SWITCHER */}
            <div className="p-4 pt-2">
                <div className="bg-slate-100 p-1 rounded-2xl flex relative">
                    <div className={`absolute top-1 bottom-1 w-[48%] bg-white rounded-xl shadow-sm transition-all duration-300 ease-out ${activeTab === 'notes' ? 'translate-x-[100%]' : 'translate-x-0'}`}></div>
                    <button onClick={() => setActiveTab('video')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors ${activeTab === 'video' ? 'text-violet-600 font-bold' : 'text-slate-500 font-medium'}`}>
                        <Play size={18} /> Video
                    </button>
                    <button onClick={() => setActiveTab('notes')} className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors ${activeTab === 'notes' ? 'text-violet-600 font-bold' : 'text-slate-500 font-medium'}`}>
                        <FileText size={18} /> Notes
                    </button>
                </div>
            </div>
        </div>

        {/* --- PLAYLIST DRAWER (UNCHANGED) --- */}
        {showPlaylist && (
            <div className="fixed inset-0 z-[60]">
               <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={() => setShowPlaylist(false)}></div>
               <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[32px] h-[75vh] flex flex-col animate-slide-up shadow-2xl">
                  <div className="p-5 border-b border-slate-100 flex justify-between items-center">
                     <h3 className="text-lg font-bold text-slate-800">Current Playlist</h3>
                     <button onClick={() => setShowPlaylist(false)} className="bg-slate-100 p-2 rounded-full text-slate-500 hover:bg-slate-200"><X size={20}/></button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-5 space-y-3">
                     {[1,2,3].map((item, idx) => (
                        <div key={idx} className={`flex items-center gap-4 p-3 rounded-2xl transition-colors cursor-pointer ${idx === 0 ? 'bg-indigo-50 border border-indigo-100' : 'bg-white hover:bg-slate-50 border border-transparent'}`}>
                           <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${idx === 0 ? 'bg-indigo-200 text-indigo-700' : 'bg-slate-100 text-slate-500'}`}>{idx + 1}</div>
                           <div className="flex-1">
                              <p className={`text-sm font-bold ${idx === 0 ? 'text-indigo-900' : 'text-slate-800'}`}>Part {item}</p>
                              <p className="text-xs text-slate-500">10:00 mins</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
        )}
    </div>
  );
}