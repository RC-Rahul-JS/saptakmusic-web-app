import React, { useState, useEffect } from "react";
import { 
  Layout, FileText, Music, Video, Save, UploadCloud, Eye, Play, 
  Users, ChevronLeft, Edit3, Plus, Maximize2, Minimize2, Trash2, 
  Wind, Mic, BookOpen, Search, Mail, IndianRupee, Settings, CheckCircle,
  UserCog, Shield, Phone, Clock, ShieldCheck, UserPlus, X, Check, Crown, AlertCircle
} from "lucide-react";

// --- 1. MOCK DATA ---

const INITIAL_INSTRUMENTS = [
  { id: 1, name: "Bansuri (Flute)", iconType: "wind", lessonsCount: 1 },
  { id: 2, name: "Harmonium", iconType: "music", lessonsCount: 1 },
  { id: 3, name: "Vocal (Classical)", iconType: "mic", lessonsCount: 0 },
  { id: 4, name: "Tabla", iconType: "music", lessonsCount: 0 },
];

const MOCK_STUDENTS = [
  { id: 101, name: "Rahul Sharma", email: "rahul.s@example.com", phone: "9876543210", course: "Bansuri", status: "Active" },
  { id: 102, name: "Priya Singh", email: "priya.singh99@gmail.com", phone: "9800012345", course: "Harmonium", status: "Active" },
  { id: 103, name: "Amit Verma", email: "amit.v@workmail.com", phone: "9988776655", course: "Vocal", status: "Pending" },
  { id: 104, name: "Sneha Gupta", email: "sneha.g@example.com", phone: "9123456789", course: "Bansuri", status: "Active" },
  { id: 105, name: "Rohan Das", email: "rohan.d@test.com", phone: "9000090000", course: "Tabla", status: "Active" },
];

// --- UPDATED ADMIN DATA ---
// rahulrc7089@gmail.com is set as Permanent Owner
const INITIAL_ADMINS = [
  { 
    id: 1, 
    name: "Rahul", 
    role: "Super Admin", 
    email: "rahulrc7089@gmail.com", 
    phone: "+91 98765 43210", 
    isPermanent: true, // Cannot be deleted
    addedOn: "Owner" 
  },
  { 
    id: 2, 
    name: "Vikram Singh", 
    role: "Admin", 
    email: "vikram.content@saptak.com", 
    phone: "+91 98000 12345", 
    isPermanent: false,
    addedOn: "12 Dec 2024" 
  }
];

const MOCK_LESSONS = [
  { 
    id: 101, 
    instrumentId: 1, 
    title: "राग कल्याण (यमन) - संपूर्ण परिचय", 
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    htmlContent: `<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><title>Demo</title></head><body style="font-family:sans-serif; padding:20px;"><h1>Raag Yaman</h1><p>Sample content...</p></body></html>`
  },
  { 
    id: 201, 
    instrumentId: 2, 
    title: "Lesson 1: Hand Placement", 
    videoUrl: "",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    htmlContent: `<!DOCTYPE html><html><body class="p-4"><h2 class="text-xl font-bold text-indigo-600">Basic Posture</h2></body></html>`
  }
];

const DEFAULT_HTML = `<!DOCTYPE html><html><body class="p-4"><h1 class="text-2xl font-bold">New Lesson</h1><p>Start writing content...</p></body></html>`;

// Helper for Icons
const getIcon = (type) => {
  switch(type) {
    case "wind": return <Wind size={20}/>;
    case "mic": return <Mic size={20}/>;
    default: return <Music size={20}/>;
  }
};

const SaptakAdmin = () => {
  // --- GLOBAL STATE ---
  const [instruments, setInstruments] = useState(INITIAL_INSTRUMENTS);
  const [lessons, setLessons] = useState(MOCK_LESSONS);
  
  // Admin State
  const [admins, setAdmins] = useState(INITIAL_ADMINS);
  
  const [activeTab, setActiveTab] = useState("library"); 
  const [lessonToEdit, setLessonToEdit] = useState(null);

  // Library View State
  const [libraryView, setLibraryView] = useState("grid");
  const [selectedLibInstrument, setSelectedLibInstrument] = useState(null);

  // --- ACTIONS ---
  const handleEditRequest = (lesson) => {
    setLessonToEdit(lesson);
    setActiveTab("upload");
  };

  const handleDeleteLesson = (lessonId) => {
    if(window.confirm("Are you sure you want to delete this lesson?")) {
      setLessons(lessons.filter(l => l.id !== lessonId));
    }
  };

  // --- 1. INSTRUMENT MANAGER PAGE ---
  const InstrumentsView = () => {
    const [newInstName, setNewInstName] = useState("");
    const [newInstType, setNewInstType] = useState("music");

    const handleCreate = () => {
      if (!newInstName.trim()) return;
      const newId = instruments.length + 1;
      const newInst = {
        id: newId,
        name: newInstName,
        iconType: newInstType,
        lessonsCount: 0
      };
      setInstruments([...instruments, newInst]);
      setNewInstName("");
      alert(`${newInstName} added successfully!`);
    };

    return (
      <div className="p-8 h-full flex flex-col bg-slate-50 overflow-y-auto">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Instrument Manager</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Plus size={18} className="text-indigo-600"/> Add New Instrument</h3>
               <div className="mb-4">
                 <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Instrument Name</label>
                 <input type="text" placeholder="e.g. Sitar, Violin..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold outline-none focus:ring-2 focus:ring-indigo-100" value={newInstName} onChange={(e) => setNewInstName(e.target.value)} />
               </div>
               <div className="mb-6">
                 <label className="block text-xs font-bold text-slate-400 mb-2 uppercase">Select Icon Type</label>
                 <div className="grid grid-cols-3 gap-2">
                    {['music', 'wind', 'mic'].map((type) => (
                      <button key={type} onClick={() => setNewInstType(type)} className={`flex flex-col items-center justify-center py-3 rounded-xl border-2 transition-all ${newInstType === type ? 'border-indigo-500 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                        {getIcon(type)}
                        <span className="text-[10px] font-bold mt-1 uppercase">{type}</span>
                      </button>
                    ))}
                 </div>
               </div>
               <button onClick={handleCreate} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-900 transition-colors">Create Instrument</button>
            </div>
          </div>
          <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                 <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center"><span className="font-bold text-slate-500 text-sm">Existing Instruments ({instruments.length})</span></div>
                 <div className="divide-y divide-slate-100">
                    {instruments.map((inst) => (
                      <div key={inst.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">{getIcon(inst.iconType)}</div>
                             <div><h4 className="font-bold text-slate-700">{inst.name}</h4><p className="text-xs text-slate-400">{inst.lessonsCount} Lessons Created</p></div>
                          </div>
                          <button className="text-slate-300 hover:text-red-500 p-2"><Trash2 size={16}/></button>
                      </div>
                    ))}
                 </div>
              </div>
          </div>
        </div>
      </div>
    );
  };

  // --- 2. UPLOAD / EDITOR PAGE ---
  const DirectUploadPage = () => {
    const initialState = lessonToEdit 
      ? { targetInstrumentId: lessonToEdit.instrumentId, title: lessonToEdit.title, videoUrl: lessonToEdit.videoUrl, audioUrl: lessonToEdit.audioUrl, htmlContent: lessonToEdit.htmlContent }
      : { targetInstrumentId: instruments[0]?.id || "", title: "", videoUrl: "", audioUrl: "", htmlContent: DEFAULT_HTML };

    const [uploadForm, setUploadForm] = useState(initialState);
    const [isFullScreen, setIsFullScreen] = useState(false);

    useEffect(() => {
        if (lessonToEdit) {
            setUploadForm({
                targetInstrumentId: lessonToEdit.instrumentId,
                title: lessonToEdit.title,
                videoUrl: lessonToEdit.videoUrl,
                audioUrl: lessonToEdit.audioUrl,
                htmlContent: lessonToEdit.htmlContent
            });
        }
    }, [lessonToEdit]);

    const handleSave = () => {
      if(lessonToEdit) {
         const updatedLessons = lessons.map(l => l.id === lessonToEdit.id ? { ...l, ...uploadForm, instrumentId: parseInt(uploadForm.targetInstrumentId) } : l);
         setLessons(updatedLessons);
         alert(`Lesson updated successfully!`);
         setLessonToEdit(null);
      } else {
         const newLesson = {
             id: Date.now(),
             instrumentId: parseInt(uploadForm.targetInstrumentId),
             ...uploadForm
         };
         setLessons([...lessons, newLesson]);
         alert(`New lesson created successfully!`);
      }
      setUploadForm({ ...uploadForm, title: "", videoUrl: "", audioUrl: "", htmlContent: DEFAULT_HTML });
    };

    const handleCancel = () => {
        setLessonToEdit(null);
        setUploadForm({ ...uploadForm, title: "", videoUrl: "", audioUrl: "", htmlContent: DEFAULT_HTML });
        if(lessonToEdit) setActiveTab("library");
    };

    const handleFile = (e, field) => {
      const file = e.target.files[0];
      if (file) setUploadForm({ ...uploadForm, [field]: URL.createObjectURL(file) });
    };

    return (
      <div className="flex flex-col h-full bg-slate-50">
        <div className="bg-white px-8 py-5 border-b border-slate-200 shadow-sm z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {lessonToEdit ? <Edit3 className="text-indigo-600"/> : <UploadCloud className="text-indigo-600"/>} 
                {lessonToEdit ? "Edit Lesson Content" : "Upload New Lesson"}
              </h2>
           </div>
           <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative">
                <select 
                  className="appearance-none bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold py-3 pl-4 pr-10 rounded-xl cursor-pointer focus:outline-none hover:bg-indigo-100 transition-colors"
                  value={uploadForm.targetInstrumentId}
                  onChange={(e) => setUploadForm({...uploadForm, targetInstrumentId: e.target.value})}
                >
                  {instruments.map(inst => (<option key={inst.id} value={inst.id}>{inst.name}</option>))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-indigo-500"><BookOpen size={16}/></div>
              </div>
              {lessonToEdit && (<button onClick={handleCancel} className="px-4 py-3 text-slate-500 font-bold hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>)}
              <button onClick={handleSave} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-indigo-700 flex items-center gap-2 active:scale-95">
                  <Save size={18} /> {lessonToEdit ? "Update Lesson" : "Publish Lesson"}
              </button>
           </div>
        </div>
        
        <div className="flex-1 overflow-hidden p-6">
          <div className={`grid gap-6 h-full transition-all duration-300 ${isFullScreen ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'}`}>
            {!isFullScreen && (
              <div className="flex flex-col gap-4 overflow-y-auto pr-2 pb-20">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                   <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Lesson Title</label>
                   <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100" placeholder="e.g. Raag Yaman - Aalap Part 1" value={uploadForm.title} onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})}/>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
                    <h3 className="font-bold text-slate-700 text-sm">Attached Media</h3>
                    <div className="flex gap-2"><input type="text" placeholder="Paste Video URL..." className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs" value={uploadForm.videoUrl} onChange={(e) => setUploadForm({...uploadForm, videoUrl: e.target.value})} /><label className="bg-slate-100 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer hover:bg-slate-200">Upload <input type="file" className="hidden" accept="video/*" onChange={(e) => handleFile(e, 'videoUrl')}/></label></div>
                    <div className="flex gap-2"><input type="text" placeholder="Paste Audio URL..." className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs" value={uploadForm.audioUrl} onChange={(e) => setUploadForm({...uploadForm, audioUrl: e.target.value})} /><label className="bg-slate-100 px-3 py-2 rounded-xl text-xs font-bold cursor-pointer hover:bg-slate-200">Upload <input type="file" className="hidden" accept="audio/*" onChange={(e) => handleFile(e, 'audioUrl')}/></label></div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-1 flex flex-col min-h-[300px]">
                    <h3 className="font-bold text-slate-700 text-sm mb-2">Lesson Content (HTML)</h3>
                    <textarea className="flex-1 w-full bg-slate-900 text-green-400 font-mono text-xs p-4 rounded-xl resize-none outline-none leading-relaxed" value={uploadForm.htmlContent} onChange={(e) => setUploadForm({...uploadForm, htmlContent: e.target.value})}/>
                </div>
              </div>
            )}
            <div className="flex flex-col items-center bg-slate-200/50 rounded-3xl border border-slate-200 p-4 relative justify-center">
               <button onClick={() => setIsFullScreen(!isFullScreen)} className="absolute top-4 right-4 z-20 bg-white p-2 rounded-lg shadow text-slate-500 hover:text-indigo-600">{isFullScreen ? <Minimize2 size={20}/> : <Maximize2 size={20}/>}</button>
               <div className={`bg-black rounded-[2.5rem] p-3 shadow-2xl border-[6px] border-slate-800 relative flex flex-col transition-all duration-500 ${isFullScreen ? 'w-[550px] h-[90%]' : 'w-full max-w-[370px] h-full max-h-[700px]'}`}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>
                  <div className="bg-white w-full h-full rounded-[2rem] overflow-hidden flex flex-col relative">
                     <div className={`${isFullScreen ? 'h-[320px]' : 'h-[200px]'} bg-black relative flex-shrink-0 flex items-center justify-center`}>{uploadForm.videoUrl ? <video src={uploadForm.videoUrl} controls className="w-full h-full object-contain"/> : <span className="text-white/30 text-xs">Video Placeholder</span>}</div>
                     {uploadForm.audioUrl && (<div className="bg-indigo-50 px-3 py-2 flex items-center gap-2 border-b border-indigo-100 flex-shrink-0"><div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-white"><Play size={12}/></div><div className="text-[10px] font-bold text-indigo-900">Audio Track</div></div>)}
                     <div className="flex-1 overflow-y-auto bg-white p-0"><div dangerouslySetInnerHTML={{ __html: uploadForm.htmlContent }} /></div>
                  </div>
               </div>
               <div className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Eye size={12}/> Live Preview</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- 3. LIBRARY VIEW ---
  const LibraryView = () => {
    const filteredLessons = selectedLibInstrument 
        ? lessons.filter(l => l.instrumentId === selectedLibInstrument.id) 
        : [];

    return (
      <div className="h-full flex flex-col bg-slate-50">
        {libraryView === 'grid' ? (
          <div className="p-8 overflow-y-auto">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Content Library</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {instruments.map((inst) => {
                  const count = lessons.filter(l => l.instrumentId === inst.id).length;
                  return (
                    <div key={inst.id} onClick={() => { setSelectedLibInstrument(inst); setLibraryView('list'); }} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
                        <div className="flex justify-between items-start mb-4"><div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">{getIcon(inst.iconType)}</div><span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded-lg group-hover:bg-indigo-100 group-hover:text-indigo-600">ID: {inst.id}</span></div>
                        <h3 className="text-xl font-bold text-slate-800">{inst.name}</h3>
                        <p className="text-slate-500 mt-2 text-sm">{count} Lessons Available</p>
                    </div>
                  );
              })}
            </div>
          </div>
        ) : (
          <div className="p-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <button onClick={() => setLibraryView('grid')} className="p-2 hover:bg-slate-200 rounded-full"><ChevronLeft size={24} /></button>
                    <h2 className="text-2xl font-bold text-slate-800">{selectedLibInstrument?.name} <span className="text-slate-400 font-normal">Library</span></h2>
                </div>
                <button onClick={() => { setLessonToEdit(null); setActiveTab('upload'); }} className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-indigo-700">
                    <Plus size={16}/> Add New
                </button>
            </div>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 overflow-y-auto">
               {filteredLessons.length === 0 ? (
                    <div className="p-10 text-center text-slate-400">
                        <BookOpen size={48} className="mx-auto mb-4 opacity-20"/>
                        <p>No lessons found for {selectedLibInstrument?.name}.</p>
                    </div>
               ) : (
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Title</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase">Media</th>
                                <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredLessons.map(lesson => (
                                <tr key={lesson.id} className="hover:bg-slate-50">
                                    <td className="p-4 font-semibold text-slate-700">{lesson.title}</td>
                                    <td className="p-4 flex gap-2">
                                        {lesson.videoUrl && <span className="bg-pink-100 text-pink-600 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1"><Video size={10}/> Video</span>}
                                        {lesson.audioUrl && <span className="bg-indigo-100 text-indigo-600 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1"><Music size={10}/> Audio</span>}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button onClick={() => handleEditRequest(lesson)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg mr-2" title="Edit Lesson"><Edit3 size={18}/></button>
                                        <button onClick={() => handleDeleteLesson(lesson.id)} className="p-2 text-red-400 hover:bg-red-50 rounded-lg" title="Delete Lesson"><Trash2 size={18}/></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
               )}
            </div>
          </div>
        )}
      </div>
    );
  };

  // --- 4. STUDENT VIEW ---
  const StudentsView = () => (
    <div className="p-8 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div><h2 className="text-2xl font-bold text-slate-800">Student Database</h2><p className="text-slate-500 text-sm">Manage enrolled students and fee status</p></div>
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2 flex items-center gap-2 shadow-sm"><Search size={18} className="text-slate-400"/><input type="text" placeholder="Search students..." className="outline-none text-sm"/></div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 overflow-y-auto">
         <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
               <tr>
                  <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Student Name</th>
                  <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Email ID</th>
                  <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider">Course Name</th>
                  <th className="p-5 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Action</th>
               </tr>
            </thead>
            <tbody>
               {MOCK_STUDENTS.map((student) => (
                  <tr key={student.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                      <td className="p-5"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">{student.name.charAt(0)}</div><span className="font-bold text-slate-700">{student.name}</span></div></td>
                      <td className="p-5"><div className="flex items-center gap-2 text-slate-500 text-sm"><Mail size={14} /> {student.email}</div></td>
                      <td className="p-5"><span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg text-sm font-medium border border-slate-200">{student.course}</span></td>
                      <td className="p-5 text-right"><button className="text-slate-400 hover:text-indigo-600 p-2"><Edit3 size={16}/></button></td>
                  </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );

  // --- 5. ADMINS VIEW (UPDATED: Search User Base) ---
  const AdminsView = () => {
    // 1. Logic for searching the STUDENT BASE to find new admins
    const [userSearchTerm, setUserSearchTerm] = useState("");
    const [foundUsers, setFoundUsers] = useState([]);

    useEffect(() => {
      if (userSearchTerm.length > 0) {
        // Search in MOCK_STUDENTS (The user base)
        const results = MOCK_STUDENTS.filter(user => 
            (user.name.toLowerCase().includes(userSearchTerm.toLowerCase()) || 
             user.email.toLowerCase().includes(userSearchTerm.toLowerCase())) &&
            // Filter out people who are ALREADY admins
            !admins.some(admin => admin.email === user.email)
        );
        setFoundUsers(results);
      } else {
        setFoundUsers([]);
      }
    }, [userSearchTerm, admins]);

    // 2. Promote Logic
    const promoteToAdmin = (user) => {
        const newAdmin = {
            id: Date.now(),
            name: user.name,
            role: "Admin",
            email: user.email,
            phone: user.phone || "N/A",
            isPermanent: false,
            addedOn: new Date().toLocaleDateString()
        };
        setAdmins([...admins, newAdmin]);
        setUserSearchTerm(""); // Clear search
        alert(`${user.name} is now an Admin!`);
    };

    // 3. Remove Logic (Restricted for Owner)
    const removeAdmin = (id) => {
      const adminToRemove = admins.find(a => a.id === id);
      if(adminToRemove.isPermanent) {
          alert("You cannot remove the Super Admin.");
          return;
      }
      if(window.confirm(`Remove ${adminToRemove.name} from admin list?`)) {
        setAdmins(admins.filter(a => a.id !== id));
      }
    };

    return (
      <div className="p-8 flex flex-col h-full bg-slate-50 overflow-hidden">
        <div className="mb-6">
           <h2 className="text-3xl font-bold text-slate-800 mb-2">Admin Team</h2>
           <p className="text-slate-500">Manage administrators. You can grant admin access to existing users from the student database.</p>
        </div>
  
        <div className="flex-1 flex gap-8 overflow-hidden">
           
           {/* LEFT COLUMN: Current Admins List */}
           <div className="flex-1 overflow-y-auto pr-2">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Current Administrators</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {admins.map((admin) => (
                    <div key={admin.id} className={`bg-white rounded-2xl p-5 shadow-sm border ${admin.isPermanent ? 'border-indigo-200 ring-2 ring-indigo-50' : 'border-slate-200'} relative group`}>
                        {admin.isPermanent && (
                          <div className="absolute top-0 right-0 bg-indigo-600 text-white px-3 py-1 rounded-bl-xl rounded-tr-xl text-[10px] font-bold flex items-center gap-1 z-10">
                            <Crown size={12} fill="white"/> OWNER
                          </div>
                        )}
                        
                        <div className="flex items-start gap-4">
                            <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center border-2 border-white shadow">
                                <span className="text-xl font-bold text-indigo-600 uppercase">{admin.name.charAt(0)}</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-slate-800">{admin.name}</h3>
                                <p className="text-xs font-bold text-slate-400 mb-1">{admin.role}</p>
                                <div className="text-xs text-slate-500 flex items-center gap-1 mb-3"><Mail size={12}/> {admin.email}</div>
                                
                                {!admin.isPermanent && (
                                   <button onClick={() => removeAdmin(admin.id)} className="text-xs font-bold text-red-400 hover:text-red-600 flex items-center gap-1 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                                      <Trash2 size={12}/> Remove Access
                                   </button>
                                )}
                            </div>
                        </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* RIGHT COLUMN: Search & Add Panel */}
           <div className="w-96 bg-white border-l border-slate-200 p-6 flex flex-col shadow-xl z-10">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2"><UserPlus size={20} className="text-indigo-600"/> Add New Admin</h3>
              
              {/* Search Bar */}
              <div className="relative mb-6">
                 <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Search size={16}/></div>
                 <input 
                   type="text" 
                   placeholder="Search user email or name..." 
                   className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm font-semibold outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                   value={userSearchTerm}
                   onChange={(e) => setUserSearchTerm(e.target.value)}
                 />
              </div>

              {/* Results Area */}
              <div className="flex-1 overflow-y-auto">
                 {userSearchTerm.length === 0 ? (
                    <div className="text-center mt-10 opacity-40">
                       <Users size={40} className="mx-auto mb-2 text-slate-400"/>
                       <p className="text-xs text-slate-500">Search the student database to find a user to promote.</p>
                    </div>
                 ) : (
                    <div className="space-y-3">
                       {foundUsers.length === 0 ? (
                          <div className="text-center mt-4 text-xs text-slate-400">No users found matching "{userSearchTerm}"</div>
                       ) : (
                          foundUsers.map(user => (
                             <div key={user.id} className="border border-slate-200 rounded-xl p-3 hover:bg-slate-50 transition-colors">
                                <div className="flex justify-between items-start mb-2">
                                   <div>
                                      <h4 className="font-bold text-slate-700 text-sm">{user.name}</h4>
                                      <p className="text-xs text-slate-400">{user.email}</p>
                                   </div>
                                </div>
                                <button onClick={() => promoteToAdmin(user)} className="w-full bg-indigo-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-1">
                                   <ShieldCheck size={14}/> Make Admin
                                </button>
                             </div>
                          ))
                       )}
                    </div>
                 )}
              </div>
           </div>

        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex fixed inset-0 overflow-hidden">
      
      {/* SIDEBAR */}
      <div className="w-64 bg-white border-r border-slate-200 p-6 hidden md:flex flex-col h-full z-20">
        <h1 className="text-2xl font-bold text-indigo-600 mb-10 flex items-center gap-2"><Layout /> Saptak Admin</h1>
        <div className="space-y-6">
           <div>
             <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Content Creation</p>
             <button onClick={() => { setLessonToEdit(null); setActiveTab('upload'); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all mb-2 ${activeTab === 'upload' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}><UploadCloud size={18} /> {lessonToEdit ? 'Editing Lesson' : 'Upload Lesson'}</button>
           </div>
           <div>
             <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Management</p>
             <button onClick={() => setActiveTab('library')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'library' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}><BookOpen size={18} /> Content Library</button>
             <button onClick={() => setActiveTab('students')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'students' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}><Users size={18} /> Student Base</button>
             <button onClick={() => setActiveTab('instruments')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'instruments' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}><Settings size={18} /> Instruments</button>
             <button onClick={() => setActiveTab('admins')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'admins' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}><UserCog size={18} /> Admin Team</button>
           </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {activeTab === 'upload' && <DirectUploadPage />}
        {activeTab === 'library' && <LibraryView />}
        {activeTab === 'students' && <StudentsView />}
        {activeTab === 'instruments' && <InstrumentsView />}
        {activeTab === 'admins' && <AdminsView />}
      </div>
    </div>
  );
};

export default SaptakAdmin;