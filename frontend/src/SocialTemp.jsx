import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Mic, Play, Pause, Heart, MessageCircle, Share2, X, Send, 
  MoreVertical, UploadCloud, Music, Trash2, Zap, LayoutGrid, Search, Scissors
} from 'lucide-react';

// ---------------- 0. GLOBAL STYLES ----------------
const GlobalStyles = () => (
  <style>{`
    @keyframes waveBounce {
      0% { transform: scaleY(1.0); }
      50% { transform: scaleY(1.6); }
      100% { transform: scaleY(1.0); }
    }
    .animate-wave {
      animation: waveBounce 0.4s ease-in-out infinite;
    }
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
);

// ---------------- 1. RECORDING HOOK ----------------

const useAudioRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null); 
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream; 

      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAudioBlob(blob);
        setAudioURL(url);
        audioChunksRef.current = [];
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      alert('Microphone access needed.');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }

      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const reset = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
    }
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
    }
    
    setAudioURL(null);
    setAudioBlob(null);
    setRecordingTime(0);
    setIsRecording(false);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAudioBlob(file);
    setAudioURL(url);
    setRecordingTime(0);
  };

  return {
    isRecording,
    audioURL,
    audioBlob,
    recordingTime,
    startRecording,
    stopRecording,
    reset,
    handleFileUpload,
  };
};

const formatTime = (s) => {
  if (!s || isNaN(s)) return '0:00';
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// WAV encoder
const audioBufferToWav = (buffer) => {
  const numOfChan = buffer.numberOfChannels;
  const length = buffer.length * numOfChan * 2 + 44;
  const bufferArray = new ArrayBuffer(length);
  const view = new DataView(bufferArray);

  const writeString = (view, offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  let offset = 0;
  writeString(view, offset, 'RIFF'); offset += 4;
  view.setUint32(offset, 36 + buffer.length * numOfChan * 2, true); offset += 4;
  writeString(view, offset, 'WAVE'); offset += 4;
  writeString(view, offset, 'fmt '); offset += 4;
  view.setUint32(offset, 16, true); offset += 4;
  view.setUint16(offset, 1, true); offset += 2;
  view.setUint16(offset, numOfChan, true); offset += 2;
  view.setUint32(offset, buffer.sampleRate, true); offset += 4;
  view.setUint32(offset, buffer.sampleRate * numOfChan * 2, true); offset += 4;
  view.setUint16(offset, numOfChan * 2, true); offset += 2;
  view.setUint16(offset, 16, true); offset += 2;
  writeString(view, offset, 'data'); offset += 4;
  view.setUint32(offset, buffer.length * numOfChan * 2, true); offset += 4;

  const channels = [];
  for (let i = 0; i < numOfChan; i++) channels.push(buffer.getChannelData(i));

  let sampleIndex = 0;
  while (sampleIndex < buffer.length) {
    for (let ch = 0; ch < numOfChan; ch++) {
      let sample = channels[ch][sampleIndex];
      sample = Math.max(-1, Math.min(1, sample));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
    sampleIndex++;
  }
  return bufferArray;
};

// ---------------- 2. UI SUB COMPONENTS ----------------

const SkeletonPost = () => (
  <div className="bg-white rounded-[2rem] p-5 mb-5 shadow-sm border border-slate-100 animate-pulse">
    <div className="flex gap-4 items-center mb-4">
      <div className="w-12 h-12 bg-slate-100 rounded-full" />
      <div className="space-y-2">
        <div className="w-24 h-3 bg-slate-100 rounded-full" />
        <div className="w-16 h-2 bg-slate-100 rounded-full" />
      </div>
    </div>
    <div className="h-16 bg-slate-50 rounded-2xl w-full" />
  </div>
);

const InteractiveWaveform = ({ src, duration, currentTime, onSeek, active }) => {
  const [peaks, setPeaks] = useState(null);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const buildFallback = () => {
    const bars = [];
    for (let i = 0; i < 40; i++) {
      const x = (i / 40) * Math.PI * 2;
      const base = (Math.sin(x) + 1) / 2; 
      const noise = (Math.random() - 0.5) * 0.3;
      let v = base * 0.8 + 0.2 + noise;
      v = Math.max(0.2, Math.min(1, v));
      bars.push(v);
    }
    return bars;
  };

  useEffect(() => {
    if (!src) { setPeaks(buildFallback()); return; }
    setPeaks(buildFallback());
  }, [src]);

  const seekFromEvent = (e) => {
    if (!containerRef.current || !duration || !onSeek) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0] && e.touches[0].clientX) ?? 0;
    const x = clientX - rect.left;
    const clamped = Math.max(0, Math.min(rect.width, x));
    const pct = rect.width ? clamped / rect.width : 0;
    onSeek(pct * duration);
  };

  const handlePointerDown = (e) => { e.preventDefault(); draggingRef.current = true; seekFromEvent(e); };
  const handlePointerMove = (e) => { if (!draggingRef.current) return; e.preventDefault(); seekFromEvent(e); };
  const handlePointerUp = () => { draggingRef.current = false; };

  const bars = peaks || buildFallback();
  const progress = duration ? currentTime / duration : 0;
  const progressIndex = Math.floor(progress * bars.length);

  return (
    <div
      ref={containerRef}
      className="w-full h-10 flex items-center justify-between gap-[3px] px-1 cursor-pointer select-none touch-none"
      onMouseDown={handlePointerDown} onMouseMove={handlePointerMove} onMouseUp={handlePointerUp} onMouseLeave={handlePointerUp}
      onTouchStart={handlePointerDown} onTouchMove={handlePointerMove} onTouchEnd={handlePointerUp}
    >
      {bars.map((v, i) => {
        const h = 8 + v * 18;
        const isPlayed = i <= progressIndex;
        return (
          <div
            key={i}
            className={`w-[4px] rounded-full transition-colors duration-100 ${active && isPlayed ? 'animate-wave' : ''}`}
            style={{
              height: `${h}px`,
              backgroundColor: isPlayed ? '#fff' : 'rgba(255,255,255,0.3)',
              animationDelay: active ? `${i * 0.05}s` : '0s',
            }}
          />
        );
      })}
    </div>
  );
};

const AudioTrimmer = ({ duration, startTime, endTime, onChange }) => {
  const containerRef = useRef(null);

  const handleDrag = (e) => {
    if (!containerRef.current || !duration) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    const t = pct * duration;

    if (Math.abs(t - startTime) < Math.abs(t - endTime)) {
      if (t < endTime - 0.5) onChange(t, endTime);
    } else {
      if (t > startTime + 0.5) onChange(startTime, t);
    }
  };

  const left = duration ? (startTime / duration) * 100 : 0;
  const right = duration ? (endTime / duration) * 100 : 0;

  return (
    <div className="w-full mb-4 select-none">
      <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1 px-1">
        <span>Start: {formatTime(startTime)}</span>
        <span className="text-indigo-600">Dur: {formatTime(endTime - startTime)}</span>
        <span>End: {formatTime(endTime)}</span>
      </div>
      <div ref={containerRef} className="relative h-12 bg-slate-100 rounded-lg cursor-pointer overflow-hidden group" onClick={handleDrag}>
        <div className="absolute inset-0 flex items-center justify-center gap-0.5 opacity-30 px-2">
          {[...Array(60)].map((_, i) => (
            <div key={i} className="w-0.5 bg-slate-400 rounded-full" style={{ height: `${Math.random() * 60 + 20}%` }} />
          ))}
        </div>
        <div className="absolute top-0 bottom-0 bg-indigo-500/20 border-x-2 border-indigo-500 flex items-center justify-center backdrop-blur-[1px]" style={{ left: `${left}%`, width: `${right - left}%` }}>
          <div className="flex items-center justify-center gap-0.5 w-full overflow-hidden px-1">
            {[...Array(30)].map((_, i) => (
              <div key={i} className="w-0.5 bg-indigo-500 rounded-full" style={{ height: `${Math.random() * 60 + 20}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------------- 3. MAIN COMPONENT ----------------

export default function Social() {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('FEED');
  const [activeCommentPostId, setActiveCommentPostId] = useState(null);
  const [uploadMode, setUploadMode] = useState('mic');
  const [caption, setCaption] = useState('');

  const {
    isRecording, audioURL, audioBlob, recordingTime,
    startRecording, stopRecording, reset, handleFileUpload,
  } = useAudioRecorder();

  const [totalDuration, setTotalDuration] = useState(0);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(0);

  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);
  const [previewPos, setPreviewPos] = useState(0);
  const previewAudioRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [newCommentText, setNewCommentText] = useState('');
  const [replyingToCommentId, setReplyingToCommentId] = useState(null);
  const [expandedThreads, setExpandedThreads] = useState({});
  const commentInputRef = useRef(null);

  const [posts, setPosts] = useState([]);
  
  // Feed Audio Player State
  const [playingId, setPlayingId] = useState(null);
  const feedAudioRef = useRef(null);
  const feedAnimFrameRef = useRef(null);
  const [feedProgress, setFeedProgress] = useState({}); 

  const [isPublishing, setIsPublishing] = useState(false);

  // 1. Initial Data Load
  useEffect(() => {
    const t = setTimeout(() => {
      setPosts([
        {
          id: 1,
          user: 'Alex Design',
          avatar: 'https://i.pravatar.cc/150?u=alex',
          audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
          duration: '02:15',
          durationSeconds: 135,
          caption: 'Fresh idea for the new project. 💡✨',
          likes: 240,
          isLiked: false,
          comments: [
            {
              id: 101, user: 'John Doe', text: 'This sounds amazing!', time: '2h',
              replies: [{ id: 201, user: 'Alex Design', text: 'Thanks John!', time: '1h' }],
            },
          ],
        },
        {
          id: 2,
          user: 'Sarah V.',
          avatar: 'https://i.pravatar.cc/150?u=sarah',
          audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
          duration: '01:30',
          durationSeconds: 90,
          caption: 'Morning thoughts. ☕',
          likes: 85,
          isLiked: false,
          comments: [],
        },
      ]);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(t);
  }, []);

  // 2. Load Creator Audio Duration
  useEffect(() => {
    if (!audioURL) {
      setTotalDuration(0); setTrimStart(0); setTrimEnd(0); setPreviewPos(0);
      return;
    }
    const audio = new Audio(audioURL);
    audio.onloadedmetadata = () => {
        let d = audio.duration;
        if(d === Infinity) {
             audio.currentTime = 1e101;
             audio.ontimeupdate = function() {
                 this.ontimeupdate = null;
                 audio.currentTime = 0;
                 setTotalDuration(audio.duration || 0);
                 setTrimStart(0);
                 setTrimEnd(audio.duration || 0);
             }
        } else {
            setTotalDuration(d);
            setTrimStart(0);
            setTrimEnd(d);
        }
    };
  }, [audioURL]);

  // 3. CLEANUP
  const resetCreatorAudio = useCallback(() => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current = null;
    }
    setIsPreviewPlaying(false);
    setPreviewPos(0);
    reset(); // Fully kill mic and blob
    setTotalDuration(0);
    setTrimStart(0);
    setTrimEnd(0);
    setCaption('');
  }, [reset]);

  // 4. Feed Player Logic
  const stopFeedAudio = () => {
    if (feedAudioRef.current) feedAudioRef.current.pause();
    if (feedAnimFrameRef.current) cancelAnimationFrame(feedAnimFrameRef.current);
    setPlayingId(null);
  };

  const togglePlay = (id, src, durationSeconds, startAt) => {
    if (playingId === id && startAt == null) {
      stopFeedAudio();
      return;
    }
    if (playingId === id && feedAudioRef.current && startAt != null) {
      feedAudioRef.current.currentTime = startAt;
      setFeedProgress(prev => ({ ...prev, [id]: startAt }));
      return;
    }

    stopFeedAudio();

    const audio = new Audio(src);
    feedAudioRef.current = audio;

    const updateProgress = () => {
        if(!feedAudioRef.current) return;
        if (feedAudioRef.current.ended || feedAudioRef.current.currentTime >= feedAudioRef.current.duration) {
             setFeedProgress(prev => ({ ...prev, [id]: 0 }));
             stopFeedAudio();
             return;
        }
        if(!feedAudioRef.current.paused) {
            setFeedProgress(prev => ({ ...prev, [id]: feedAudioRef.current.currentTime }));
            feedAnimFrameRef.current = requestAnimationFrame(updateProgress);
        }
    };

    const startTime = startAt != null ? startAt : (feedProgress[id] || 0);
    audio.currentTime = (startTime >= (durationSeconds - 0.5)) ? 0 : startTime;
    
    audio.play().then(() => {
        setPlayingId(id);
        feedAnimFrameRef.current = requestAnimationFrame(updateProgress);
    }).catch(e => console.error("Play error", e));
  };

  // 5. Preview Player
  const ensurePreviewAudio = () => {
    if (!audioURL) return null;
    if (!previewAudioRef.current) {
      const a = new Audio(audioURL);
      previewAudioRef.current = a;
      a.onended = () => setIsPreviewPlaying(false);
    }
    return previewAudioRef.current;
  };

  useEffect(() => {
    if (!isPreviewPlaying || !previewAudioRef.current) return;
    const checkTime = () => {
        if (!previewAudioRef.current) return;
        const ct = previewAudioRef.current.currentTime;
        setPreviewPos(ct);
        if (ct >= trimEnd) {
            previewAudioRef.current.pause();
            previewAudioRef.current.currentTime = trimStart;
            setIsPreviewPlaying(false);
            setPreviewPos(trimStart);
        } else {
            requestAnimationFrame(checkTime);
        }
    };
    const anim = requestAnimationFrame(checkTime);
    return () => cancelAnimationFrame(anim);
  }, [isPreviewPlaying, trimEnd, trimStart]);

  const handlePreviewPlayPause = () => {
    if (!audioURL) return;
    const audio = ensurePreviewAudio();
    if (!audio) return;
    if (isPreviewPlaying) {
      audio.pause();
      setIsPreviewPlaying(false);
    } else {
      if (audio.currentTime < trimStart || audio.currentTime >= trimEnd) {
        audio.currentTime = trimStart;
        setPreviewPos(trimStart);
      }
      audio.play();
      setIsPreviewPlaying(true);
    }
  };

  // 6. Post Logic
  const createTrimmedBlob = async () => {
    if (!audioBlob || !totalDuration) return null;
    const start = Math.max(0, trimStart);
    const end = Math.min(totalDuration, trimEnd);
    if(start === 0 && end === totalDuration) return audioBlob;

    const arr = await audioBlob.arrayBuffer();
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const decoded = await ctx.decodeAudioData(arr);
    const sampleRate = decoded.sampleRate;
    const startSample = Math.floor(start * sampleRate);
    const endSample = Math.floor(end * sampleRate);
    const frameCount = endSample - startSample;
    const channels = decoded.numberOfChannels;
    const offCtx = new OfflineAudioContext(channels, frameCount, sampleRate);
    const trimmed = offCtx.createBuffer(channels, frameCount, sampleRate);

    for (let ch = 0; ch < channels; ch++) {
      const srcData = decoded.getChannelData(ch);
      const dstData = trimmed.getChannelData(ch);
      for (let i = 0; i < frameCount; i++) dstData[i] = srcData[startSample + i];
    }
    const src = offCtx.createBufferSource();
    src.buffer = trimmed;
    src.connect(offCtx.destination);
    src.start(0);
    const rendered = await offCtx.startRendering();
    const wavArr = audioBufferToWav(rendered);
    return new Blob([wavArr], { type: 'audio/wav' });
  };

  const handlePost = async () => {
    if (!audioBlob) return;
    setIsPublishing(true);
    try {
      let finalBlob = audioBlob;
      let finalURL = audioURL;
      const isTrimmed = (trimStart > 0.1 || trimEnd < totalDuration - 0.1);
      if (isTrimmed) {
          try {
             const trimmed = await createTrimmedBlob();
             if(trimmed) {
                 finalBlob = trimmed;
                 finalURL = URL.createObjectURL(trimmed);
             }
          } catch(e) { console.error("Trim failed", e); }
      }
      const dur = isTrimmed ? (trimEnd - trimStart) : totalDuration;
      const newPost = {
        id: Date.now(),
        user: 'You',
        avatar: 'https://i.pravatar.cc/150?u=me',
        audio: finalURL,
        duration: formatTime(dur),
        durationSeconds: dur,
        caption: caption || 'Check out my new vibe! 🎙️',
        likes: 0,
        isLiked: false,
        comments: [],
      };
      setPosts(prev => [newPost, ...prev]);
      handleCloseCreator(); 
    } finally {
      setIsPublishing(false);
    }
  };

  // 7. Feature Logic
  const handleLike = (id) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } : p));
  };

  const submitComment = () => {
    if (!newCommentText.trim()) return;
    setPosts(prev => prev.map(p => {
        if (p.id !== activeCommentPostId) return p;
        if (replyingToCommentId) {
          const comments = p.comments.map(c => {
            if (c.id !== replyingToCommentId) return c;
            const replies = c.replies ? [...c.replies] : [];
            replies.push({ id: Date.now(), user: 'You', text: newCommentText, time: 'Just now' });
            return { ...c, replies };
          });
          return { ...p, comments };
        }
        return { ...p, comments: [...p.comments, { id: Date.now(), user: 'You', text: newCommentText, time: 'Just now', replies: [] }] };
      })
    );
    setNewCommentText('');
    setReplyingToCommentId(null);
  };

  const handleReply = (commentId, username) => {
    setReplyingToCommentId(commentId);
    setNewCommentText(`@${username} `);
    commentInputRef.current?.focus();
  };

  const toggleThread = (commentId) => {
    setExpandedThreads(prev => ({ ...prev, [commentId]: !prev[commentId] }));
  };

  const filteredPosts = posts.filter(p => p.user.toLowerCase().includes(searchQuery.toLowerCase()));
  const activeComments = activeCommentPostId != null ? posts.find(p => p.id === activeCommentPostId)?.comments || [] : [];

  // 8. Navigation Handlers
  const handleOpenCreator = () => {
    stopFeedAudio(); 
    resetCreatorAudio(); 
    setViewMode('CREATOR');
  };

  const handleCloseCreator = () => {
    resetCreatorAudio();
    setViewMode('FEED');
  };

  // ---------------- RENDER ----------------

  return (
    <div className="h-[100dvh] bg-[#F8FAFC] flex justify-center font-sans text-slate-800 overflow-hidden relative selection:bg-indigo-100">
      <GlobalStyles />
      <div className="absolute top-[-20%] right-[-20%] w-[500px] h-[500px] bg-indigo-200/40 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-200/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md bg-white/40 backdrop-blur-xl h-full shadow-2xl relative flex flex-col border-x border-white/50">
        
        {/* HEADER - BUTTON REMOVED */}
        <header className="px-5 py-4 flex-shrink-0 flex items-center gap-3 bg-white/60 backdrop-blur-md border-b border-white/50 z-10">
          <div className="flex-1 bg-white/80 border border-slate-200 rounded-full flex items-center px-3 py-2.5 shadow-sm focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
            <Search size={16} className="text-slate-400" />
            <input className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-700 placeholder:text-slate-400" placeholder="Search..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)}/>
          </div>
          <img src="https://i.pravatar.cc/150?u=me" className="w-10 h-10 rounded-full border-2 border-white shadow-md flex-shrink-0" alt="profile"/>
        </header>

        {/* FEED */}
        <main className="flex-1 overflow-y-auto p-5 pb-40 no-scrollbar">
          {loading ? ( <><SkeletonPost /><SkeletonPost /></> ) : (
            filteredPosts.map(post => (
              <div key={post.id} className="bg-white rounded-[2rem] p-5 mb-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-3 items-center">
                    <img src={post.avatar} className="w-12 h-12 rounded-2xl object-cover shadow-sm" alt=""/>
                    <div>
                      <h4 className="font-bold text-slate-800 text-[15px]">{post.user}</h4>
                      <p className="text-xs font-medium text-slate-400">2 hours ago</p>
                    </div>
                  </div>
                  <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreVertical size={20} /></button>
                </div>
                <p className="text-slate-600 text-[15px] mb-5 leading-relaxed font-medium">{post.caption}</p>

                <div className={`relative overflow-hidden rounded-[1.5rem] p-3 pr-5 flex items-center gap-3 transition-all duration-500 ${playingId === post.id ? 'bg-gradient-to-r from-indigo-500 to-purple-500 shadow-xl shadow-indigo-200' : 'bg-slate-50 border border-slate-100'}`}>
                  <button onClick={() => togglePlay(post.id, post.audio, post.durationSeconds)} className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-all shadow-sm ${playingId === post.id ? 'bg-white text-indigo-600' : 'bg-white text-slate-800'}`}>
                    {playingId === post.id ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                  </button>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="h-10 flex items-center">
                        <InteractiveWaveform src={post.audio} duration={post.durationSeconds || 0} currentTime={feedProgress[post.id] || 0} active={playingId === post.id} onSeek={time => togglePlay(post.id, post.audio, post.durationSeconds, time)}/>
                    </div>
                    <div className={`flex justify-between text-[10px] font-bold mt-1 px-1 ${playingId === post.id ? 'text-indigo-100' : 'text-slate-400'}`}>
                        <span>{formatTime(feedProgress[post.id] || 0)}</span>
                        <span>{formatTime(post.durationSeconds || 0)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-5 px-2">
                  <div className="flex gap-6">
                    <button onClick={() => handleLike(post.id)} className={`flex items-center gap-2 transition-colors group ${post.isLiked ? 'text-pink-500' : 'text-slate-400 hover:text-pink-500'}`}>
                      <Heart size={22} className={`group-active:scale-125 transition-transform ${post.isLiked ? 'fill-current' : ''}`} />
                      <span className="text-sm font-bold">{post.likes}</span>
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setActiveCommentPostId(post.id); setViewMode('COMMENTS'); }} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors">
                      <MessageCircle size={22} />
                      <span className="text-sm font-bold text-slate-500">{post.comments.length}</span>
                    </button>
                  </div>
                  <button className="text-slate-300 hover:text-slate-600 transition-colors"><Share2 size={22} /></button>
                </div>
              </div>
            ))
          )}
        </main>

        {/* OVERLAYS */}
        {(viewMode === 'CREATOR' || viewMode === 'COMMENTS') && (
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[90] transition-opacity" onClick={handleCloseCreator} />
        )}

        {/* CREATOR DRAWER */}
        <div className={`fixed bottom-0 left-0 right-0 z-[100] transition-transform duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${viewMode === 'CREATOR' ? 'translate-y-0' : 'translate-y-[120%]'}`}>
          <div className="max-w-md mx-auto bg-white/95 backdrop-blur-xl rounded-t-[2.5rem] shadow-[0_-10px_60px_-15px_rgba(0,0,0,0.1)] p-1 border-t border-white">
            <div className="w-full flex justify-center pt-3 pb-1" onClick={handleCloseCreator}>
              <div className="w-12 h-1.5 bg-slate-200 rounded-full cursor-pointer" />
            </div>
            
            <div className="p-6 pt-2 pb-24 max-h-[85vh] overflow-y-auto no-scrollbar">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-slate-800">New Vibe</h3>
                <button onClick={handleCloseCreator} className="p-1.5 bg-slate-100 rounded-full text-slate-400 hover:bg-slate-200"><X size={16} /></button>
              </div>

              <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 mb-4 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
                <textarea className="w-full bg-transparent border-none text-slate-700 placeholder:text-slate-400 outline-none resize-none text-sm" rows={2} placeholder="What's on your mind?..." value={caption} onChange={e => setCaption(e.target.value)}/>
              </div>

              {!audioURL ? (
                <div className="bg-slate-50 rounded-2xl p-2 border border-slate-100 mb-4">
                  <div className="flex p-1 bg-white rounded-xl mb-2 shadow-sm">
                    <button onClick={() => setUploadMode('mic')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${uploadMode === 'mic' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400'}`}>Microphone</button>
                    <button onClick={() => setUploadMode('file')} className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${uploadMode === 'file' ? 'bg-pink-50 text-pink-600' : 'text-slate-400'}`}>Upload</button>
                  </div>
                  <div className="h-32 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 relative overflow-hidden bg-white/50">
                    {uploadMode === 'mic' ? (
                      isRecording ? (
                        <div className="flex flex-col items-center w-full">
                          <div className="text-3xl font-black text-red-500 mb-2 font-mono animate-pulse">{formatTime(recordingTime)}</div>
                          <button onClick={stopRecording} className="px-6 py-2 bg-red-500 text-white rounded-full text-xs font-bold shadow-lg shadow-red-200 hover:scale-105 transition-transform">Stop Recording</button>
                        </div>
                      ) : (
                        <button onClick={startRecording} className="flex flex-col items-center gap-2 w-full h-full justify-center group">
                          <div className="w-12 h-12 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform"><Mic size={24} /></div>
                          <span className="font-bold text-slate-400 text-xs">Tap to Record</span>
                        </button>
                      )
                    ) : (
                      <label className="flex flex-col items-center gap-2 w-full h-full justify-center cursor-pointer group">
                        <div className="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center text-pink-500 shadow-sm group-hover:scale-110 transition-transform"><UploadCloud size={24} /></div>
                        <span className="font-bold text-slate-400 text-xs">Select File</span>
                        <input type="file" accept="audio/*" onChange={handleFileUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-3 flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                      <div className="bg-white text-indigo-600 p-1.5 rounded-lg shadow-sm"><Music size={16} /></div>
                      <div className="font-bold text-xs text-indigo-900">Audio_Recorded.wav</div>
                    </div>
                    <button onClick={resetCreatorAudio} className="p-1.5 bg-white rounded-full text-slate-400 hover:text-red-500 shadow-sm transition-colors"><Trash2 size={14} /></button>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-2xl p-3 mb-4 shadow-sm">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Scissors size={14} className="text-indigo-600" />
                      <h4 className="font-bold text-slate-700 text-xs">Trim Audio</h4>
                    </div>
                    <AudioTrimmer duration={totalDuration} startTime={trimStart} endTime={trimEnd} onChange={(s, e) => { setTrimStart(s); setTrimEnd(e); if(previewPos > e || previewPos < s) { setPreviewPos(s); if(previewAudioRef.current) previewAudioRef.current.currentTime = s; } }} />
                    <div className="mt-2 bg-slate-50 p-2 rounded-xl">
                      <div className="flex items-center gap-3">
                        <button onClick={handlePreviewPlayPause} className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-900 text-white text-xs shadow-md hover:bg-slate-700 transition-colors">
                          {isPreviewPlaying ? <Pause size={14} /> : <Play size={14} className="ml-[1px]" />}
                        </button>
                        <div className="flex-1 flex flex-col justify-center">
                            <input type="range" min={0} max={totalDuration || 0} step={0.05} value={previewPos} onChange={e => {setPreviewPos(parseFloat(e.target.value) || 0); if(previewAudioRef.current) previewAudioRef.current.currentTime = parseFloat(e.target.value)}} className="w-full accent-indigo-500 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                            <div className="flex justify-between text-[9px] text-slate-400 font-bold mt-1"><span>{formatTime(previewPos)}</span><span>{formatTime(totalDuration)}</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              <button onClick={handlePost} disabled={!audioURL || isPublishing} className="w-full bg-slate-900 text-white font-bold text-base py-3 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.01] transition-all disabled:opacity-50 disabled:shadow-none disabled:hover:scale-100">
                {isPublishing ? 'Publishing...' : 'Publish Vibe'}
              </button>
            </div>
          </div>
        </div>

        {/* COMMENT DRAWER (RESTORED) */}
        <div className={`fixed bottom-0 left-0 right-0 z-[100] transition-transform duration-500 cubic-bezier(0.32, 0.72, 0, 1) ${viewMode === 'COMMENTS' ? 'translate-y-0' : 'translate-y-[120%]'}`}>
          <div className="max-w-md mx-auto bg-white w-full h-[75vh] rounded-t-[2.5rem] shadow-2xl flex flex-col border-t border-slate-100">
            <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Comments</h3>
              <button onClick={() => setViewMode('FEED')} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:bg-slate-100"><X size={18} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {activeComments.length === 0 ? (
                <div className="text-center text-slate-400 mt-10">No comments yet.</div>
              ) : (
                activeComments.map(c => (
                  <div key={c.id}>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold shrink-0">{c.user[0]}</div>
                      <div className="flex-1">
                        <div className="bg-slate-50 p-3 rounded-2xl rounded-tl-none border border-slate-100">
                          <span className="text-xs font-bold text-slate-900 block mb-1">{c.user}</span>
                          <p className="text-sm text-slate-600">{c.text}</p>
                        </div>
                        <div className="flex gap-4 mt-1 ml-2">
                          <span className="text-[10px] font-bold text-slate-400">{c.time}</span>
                          <button onClick={() => handleReply(c.id, c.user)} className="text-[10px] font-bold text-slate-500 hover:text-slate-800">Reply</button>
                        </div>
                      </div>
                    </div>
                    {c.replies && c.replies.length > 0 && (
                      <div className="ml-12 mt-2">
                        <button onClick={() => toggleThread(c.id)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-600 mb-2">
                          <div className="w-8 h-[1px] bg-slate-300" />
                          {expandedThreads[c.id] ? 'Hide replies' : `View ${c.replies.length} replies`}
                        </button>
                        {expandedThreads[c.id] && (
                          <div className="space-y-4">
                            {c.replies.map(r => (
                              <div key={r.id} className="flex gap-3">
                                <div className="w-6 h-6 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-[10px] font-bold shrink-0">{r.user[0]}</div>
                                <div className="flex-1">
                                  <div className="bg-slate-50 p-2 px-3 rounded-2xl rounded-tl-none border border-slate-100">
                                    <span className="text-xs font-bold text-slate-900 block mb-0.5">{r.user}</span>
                                    <p className="text-sm text-slate-600">{r.text}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            <div className="p-4 border-t border-slate-50 bg-white pb-32 rounded-t-[2rem] shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
              <div className="flex items-center gap-2 bg-slate-50 rounded-full px-2 py-2 border border-slate-100 focus-within:border-indigo-200 focus-within:bg-white transition-all">
                <input ref={commentInputRef} className="flex-1 bg-transparent border-none text-sm px-3 outline-none text-slate-800 placeholder:text-slate-400" placeholder="Write a comment..." value={newCommentText} onChange={e => setNewCommentText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') submitComment(); }} />
                <button onClick={submitComment} className="p-2 bg-indigo-600 rounded-full text-white shadow-md shadow-indigo-200 hover:scale-105 transition-transform"><Send size={16} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* NEW VIBE BUTTON */}
        <div className={`absolute bottom-[120px] left-0 right-0 flex justify-center items-end px-6 z-30 transition-all duration-300 pointer-events-none ${viewMode !== 'FEED' ? 'translate-y-24 opacity-0' : 'translate-y-0 opacity-100'}`}>
          <button onClick={handleOpenCreator} className="bg-slate-900 text-white pl-5 pr-7 py-3 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 active:scale-95 transition-all pointer-events-auto">
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full flex items-center justify-center"><Zap size={16} className="text-white" /></div>
            <span className="font-bold tracking-wide text-sm">NEW VIBE</span>
          </button>
        </div>

      </div>
    </div>
  );
}