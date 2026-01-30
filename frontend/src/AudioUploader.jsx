import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, Play, Pause, UploadCloud, Scissors, Trash2, StopCircle 
} from 'lucide-react';

// --- HELPER: TIME FORMATTER ---
const formatTime = (s) => {
  if (isNaN(s)) return "0:00";
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// --- INTERNAL HOOK: RECORDER ---
const useAudioRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.ondataavailable = (e) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        setAudioURL(URL.createObjectURL(blob));
        audioChunksRef.current = [];
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
      timerRef.current = setInterval(() => setRecordingTime(p => p + 1), 1000);
    } catch (err) { alert("Microphone access needed."); }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const reset = () => { setAudioURL(null); setRecordingTime(0); setIsRecording(false); if (timerRef.current) clearInterval(timerRef.current); };
  const handleFileUpload = (e) => { const file = e.target.files[0]; if (file) { setAudioURL(URL.createObjectURL(file)); setRecordingTime(0); } };
  
  return { isRecording, audioURL, recordingTime, startRecording, stopRecording, reset, handleFileUpload };
};

// --- COMPONENT: TRIMMER SLIDER ---
const AudioTrimmer = ({ duration, startTime, endTime, onChange }) => {
  const containerRef = useRef(null);

  const handleDrag = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; 
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const timeValue = percentage * duration;

    // Determine if we are moving start or end based on proximity
    if (Math.abs(timeValue - startTime) < Math.abs(timeValue - endTime)) {
      if (timeValue < endTime - 1) onChange(timeValue, endTime); 
    } else {
      if (timeValue > startTime + 1) onChange(startTime, timeValue);
    }
  };

  const leftPos = (startTime / duration) * 100;
  const rightPos = (endTime / duration) * 100;

  return (
    <div className="w-full mb-4 select-none">
      <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1 px-1">
        <span>Start: {formatTime(startTime)}</span>
        <span className="text-indigo-600">Selected: {formatTime(endTime - startTime)}</span>
        <span>End: {formatTime(endTime)}</span>
      </div>
      
      <div 
        ref={containerRef}
        className="relative h-12 bg-slate-100 rounded-lg cursor-pointer overflow-hidden group"
        onClick={handleDrag}
      >
        {/* Fake Waveform Background */}
        <div className="absolute inset-0 flex items-center justify-center gap-0.5 opacity-30 px-2">
           {[...Array(60)].map((_, i) => (
             <div key={i} className="w-0.5 bg-slate-400 rounded-full" style={{ height: `${Math.random() * 60 + 20}%`}}></div>
           ))}
        </div>

        {/* Active Region */}
        <div 
          className="absolute top-0 bottom-0 bg-indigo-500/20 border-x-2 border-indigo-500 flex items-center justify-center backdrop-blur-[1px]"
          style={{ left: `${leftPos}%`, width: `${rightPos - leftPos}%` }}
        >
             <div className="flex items-center justify-center gap-0.5 w-full overflow-hidden px-1">
                {[...Array(30)].map((_, i) => (
                  <div key={i} className="w-0.5 bg-indigo-500 rounded-full" style={{ height: `${Math.random() * 60 + 20}%`}}></div>
                ))}
             </div>
        </div>
      </div>
      <p className="text-center text-[9px] text-slate-400 mt-1 font-medium">Tap timeline to trim start/end points</p>
    </div>
  );
};

// --- MAIN EXPORT: AUDIO UPLOADER ---
export default function AudioUploader({ onAudioReady }) {
  const [uploadMode, setUploadMode] = useState('mic'); 
  const { isRecording, audioURL, recordingTime, startRecording, stopRecording, reset, handleFileUpload } = useAudioRecorder();
  
  // Trimmer State
  const [totalDuration, setTotalDuration] = useState(0);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);

  // Preview Player State
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewProgress, setPreviewProgress] = useState(0);
  const previewAudioRef = useRef(null);

  // Initialize Audio metadata when URL changes
  useEffect(() => {
    if (audioURL) {
      const audio = new Audio(audioURL);
      audio.onloadedmetadata = () => {
        if(audio.duration === Infinity || isNaN(audio.duration)) {
             audio.currentTime = 1e101;
             audio.ontimeupdate = function() {
                 this.ontimeupdate = null;
                 audio.currentTime = 0;
                 setTotalDuration(audio.duration);
                 setTrimStart(0);
                 setTrimEnd(audio.duration);
                 // Pass initial data back
                 onAudioReady({ url: audioURL, duration: audio.duration, start: 0, end: audio.duration });
             };
        } else {
            setTotalDuration(audio.duration);
            setTrimStart(0);
            setTrimEnd(audio.duration);
            onAudioReady({ url: audioURL, duration: audio.duration, start: 0, end: audio.duration });
        }
      };
      previewAudioRef.current = audio;
    } else {
        setTotalDuration(0);
        onAudioReady(null);
    }
  }, [audioURL]);

  // Handle Trim Updates
  const handleTrimChange = (start, end) => {
    setTrimStart(start);
    setTrimEnd(end);
    onAudioReady({ url: audioURL, duration: end - start, start: start, end: end });
  };

  // Preview Logic
  const togglePreview = () => {
    if (!previewAudioRef.current) return;

    if (isPreviewPlaying) {
      previewAudioRef.current.pause();
      setIsPreviewPlaying(false);
    } else {
      previewAudioRef.current.currentTime = trimStart;
      previewAudioRef.current.play();
      setIsPreviewPlaying(true);
      
      // Update progress bar loop
      const checkTime = setInterval(() => {
        if(!previewAudioRef.current) return;
        const current = previewAudioRef.current.currentTime;
        
        // Calculate progress relative to the TRIMMED selection
        const progress = ((current - trimStart) / (trimEnd - trimStart)) * 100;
        setPreviewProgress(Math.max(0, Math.min(100, progress)));

        // Stop if we hit the trim end
        if (current >= trimEnd || previewAudioRef.current.paused) {
          previewAudioRef.current.pause();
          setIsPreviewPlaying(false);
          setPreviewProgress(0);
          clearInterval(checkTime);
        }
      }, 50);
    }
  };

  const fullReset = () => {
    if(previewAudioRef.current) previewAudioRef.current.pause();
    reset();
    setTotalDuration(0);
    onAudioReady(null);
  };

  if (!audioURL) {
    return (
      <>
        <div className="flex p-1 bg-white rounded-xl mb-2 shadow-sm">
            <button onClick={() => setUploadMode('mic')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${uploadMode === 'mic' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400'}`}>Microphone</button>
            <button onClick={() => setUploadMode('file')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${uploadMode === 'file' ? 'bg-pink-50 text-pink-600' : 'text-slate-400'}`}>Upload</button>
        </div>
        <div className="h-40 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 relative overflow-hidden group hover:border-indigo-200 transition-colors bg-white/50">
            {uploadMode === 'mic' ? (
                isRecording ? (
                <div className="flex flex-col items-center w-full animate-in zoom-in">
                    <div className="text-2xl font-black text-red-500 mb-1 font-mono">{formatTime(recordingTime)}</div>
                    <button onClick={stopRecording} className="px-4 py-1.5 bg-red-500 text-white rounded-full text-xs font-bold shadow-lg shadow-red-200 hover:scale-105 transition-transform flex items-center gap-2">
                        <StopCircle size={14}/> Stop
                    </button>
                </div>
                ) : (
                <button onClick={startRecording} className="flex flex-col items-center gap-2 w-full h-full justify-center">
                    <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform"><Mic size={24} /></div>
                    <span className="font-bold text-slate-400 text-xs">Tap to Record</span>
                </button>
                )
            ) : (
                <label className="flex flex-col items-center gap-2 w-full h-full justify-center cursor-pointer">
                    <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center text-pink-500 shadow-sm group-hover:scale-110 transition-transform"><UploadCloud size={24} /></div>
                    <span className="font-bold text-slate-400 text-xs">Select File</span>
                    <input type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
                </label>
            )}
        </div>
      </>
    );
  }

  // --- RENDER WHEN AUDIO IS LOADED ---
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4">
        {/* File Info Header */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-3 flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
                <button 
                    onClick={togglePreview}
                    className="w-10 h-10 rounded-full bg-white text-indigo-600 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                >
                    {isPreviewPlaying ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor" className="ml-0.5"/>}
                </button>
                <div>
                    <div className="font-bold text-xs text-indigo-900">Recorded Audio</div>
                    <div className="text-[10px] text-indigo-400 font-medium">
                        {formatTime(trimEnd - trimStart)} • {Math.round(totalDuration)}s total
                    </div>
                </div>
            </div>
            <button onClick={fullReset} className="p-2 bg-white rounded-full text-slate-400 hover:text-red-500 shadow-sm"><Trash2 size={16}/></button>
        </div>

        {/* Trimmer UI */}
        <div className="bg-white border border-slate-100 rounded-2xl p-3 mb-4 shadow-sm relative overflow-hidden">
             {/* Preview Progress Bar Overlay */}
             {isPreviewPlaying && (
                 <div 
                    className="absolute top-0 left-0 h-1 bg-indigo-500 z-10 transition-all duration-75"
                    style={{ width: `${previewProgress}%` }}
                 />
             )}
             
            <div className="flex items-center gap-1.5 mb-2">
                <Scissors size={14} className="text-indigo-600"/>
                <h4 className="font-bold text-slate-700 text-xs">Trim Audio</h4>
            </div>
            <AudioTrimmer 
                duration={totalDuration} 
                startTime={trimStart} 
                endTime={trimEnd} 
                onChange={handleTrimChange}
            />
        </div>
    </div>
  );
}