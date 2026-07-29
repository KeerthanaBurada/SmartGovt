import React, { useState, useEffect, useMemo } from "react";
import {
  AlertCircle,
  CheckCircle,
  Clock,
  Activity,
  MapPin,
  Menu,
  X,
  BarChart3,
  FileText,
  Send,
  Mic,
  Search,
  ShieldAlert,
  Droplets,
  Zap,
  Activity as HealthIcon,
  Map as MapIcon,
  MoreHorizontal,
  Settings,
  Bell,
  Crosshair,
  AlertTriangle,
  ServerCrash,
  Trash2,
  TrendingUp,
  Flame,
  Lightbulb,
  Timer,
  Target,
  Map,
} from "lucide-react";

// --- INITIAL MOCK DATA (For Dashboard) ---
const initialComplaints = [
  {
    id: "CMP-1001",
    text: "Huge pothole near Anna Nagar 2nd Avenue, causes accidents daily.",
    category: "Roads",
    department: "Municipal Corporation - Highways",
    priority: "High",
    location: "Anna Nagar",
    language: "English",
    status: "In Progress",
    date: "2023-10-24T10:00:00Z",
  },
  {
    id: "CMP-1002",
    text: "No drinking water supply in T-Nagar for the past 3 days.",
    category: "Water",
    department: "Metro Water & Sewerage Board",
    priority: "Medium",
    location: "T-Nagar",
    language: "English",
    status: "Pending",
    date: "2023-10-25T08:30:00Z",
  },
  {
    id: "CMP-1003",
    text: "Street light not working in Velachery main road minsaram illai.",
    category: "Electricity",
    department: "State Electricity Board (TNEB)",
    priority: "Low",
    location: "Velachery",
    language: "Tamil / Tanglish",
    status: "Resolved",
    date: "2023-10-18T10:00:00Z",
    resolvedDate: "2023-10-20T14:15:00Z",
  },
  {
    id: "CMP-1004",
    text: "Fire emergency near the central market udane vanga!",
    category: "Public_Safety",
    department: "City Police & Fire Dept",
    priority: "High",
    location: "Central Market",
    language: "Tamil / Tanglish",
    status: "In Progress",
    date: "2023-10-26T09:45:00Z",
  },
  {
    id: "CMP-1005",
    text: "Garbage bins overflowing for 5 days near the school.",
    category: "Sanitation",
    department: "Municipal Solid Waste Management",
    priority: "Medium",
    location: "Anna Nagar",
    language: "English",
    status: "Pending",
    date: "2023-10-27T08:00:00Z",
  },
  {
    id: "CMP-1006",
    text: "Another massive pothole damaging cars in Anna Nagar.",
    category: "Roads",
    department: "Municipal Corporation - Highways",
    priority: "High",
    location: "Anna Nagar",
    language: "English",
    status: "Pending",
    date: "2023-10-28T11:00:00Z",
  },
  {
    id: "CMP-1007",
    text: "Water is completely brown and muddy in T-Nagar area.",
    category: "Water",
    department: "Metro Water & Sewerage Board",
    priority: "High",
    location: "T-Nagar",
    language: "English",
    status: "Pending",
    date: "2023-10-28T14:30:00Z",
  },
  {
    id: "CMP-1008",
    text: "Cleared the fallen tree blocking the main road.",
    category: "Roads",
    department: "Municipal Corporation - Highways",
    priority: "High",
    location: "Velachery",
    language: "English",
    status: "Resolved",
    date: "2023-10-21T09:00:00Z",
    resolvedDate: "2023-10-22T11:30:00Z",
  },
];

// --- MAIN APPLICATION COMPONENT ---
export default function SmartGovApp() {
  const [view, setView] = useState("submit"); // 'submit', 'track', 'dashboard'
  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem("smartgov_complaints_ml");
    return saved ? JSON.parse(saved) : initialComplaints;
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Toast Notification System
  const notify = (msg, type = "info") => {
    const id = Date.now();
    setNotifications((prev) => [...prev, { id, msg, type }]);
    setTimeout(
      () => setNotifications((prev) => prev.filter((n) => n.id !== id)),
      4000,
    );
  };

  useEffect(() => {
    localStorage.setItem("smartgov_complaints_ml", JSON.stringify(complaints));
  }, [complaints]);

  const addComplaint = (newComplaint) => {
    setComplaints([newComplaint, ...complaints]);
    notify(`Complaint ${newComplaint.id} submitted successfully!`, "success");
  };

  const updateComplaintStatus = (id, newStatus) => {
    setComplaints(
      complaints.map((c) => {
        if (c.id === id) {
          // Record resolution time when marked as Resolved
          const isResolving =
            newStatus === "Resolved" && c.status !== "Resolved";
          return {
            ...c,
            status: newStatus,
            resolvedDate: isResolving
              ? new Date().toISOString()
              : c.resolvedDate,
          };
        }
        return c;
      }),
    );
    notify(`🔔 Status Update: Ticket ${id} is now ${newStatus}`, "info");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <nav className="bg-slate-900 text-white w-full md:w-64 flex-shrink-0 md:min-h-screen flex flex-col shadow-xl z-20 relative">
        <div className="p-4 flex items-center justify-between md:justify-center border-b border-slate-700">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-blue-400 w-8 h-8" />
            <h1 className="text-xl font-bold tracking-wider">
              Smart<span className="text-blue-400">Gov</span>
            </h1>
          </div>
          <button
            className="md:hidden text-gray-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <div
          className={`${isMobileMenuOpen ? "block" : "hidden"} md:block flex-1 py-6`}
        >
          <div className="px-4 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Citizen Portal
          </div>
          <NavItem
            icon={<Send size={18} />}
            label="File a Complaint"
            isActive={view === "submit"}
            onClick={() => {
              setView("submit");
              setIsMobileMenuOpen(false);
            }}
          />
          <NavItem
            icon={<Search size={18} />}
            label="Track Status"
            isActive={view === "track"}
            onClick={() => {
              setView("track");
              setIsMobileMenuOpen(false);
            }}
          />

          <div className="px-4 mt-8 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Administration
          </div>
          <NavItem
            icon={<BarChart3 size={18} />}
            label="Live Dashboard"
            isActive={view === "dashboard"}
            onClick={() => {
              setView("dashboard");
              setIsMobileMenuOpen(false);
            }}
          />
        </div>

        <div className="p-4 text-xs text-slate-500 border-t border-slate-700 hidden md:block">
          Backend: Python FastAPI
          <br />
          Model: LinearSVC (ML)
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-gray-50 h-screen relative">
        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {view === "submit" && (
            <SubmitView
              onAdd={addComplaint}
              goToTrack={() => setView("track")}
              complaints={complaints}
              notify={notify}
            />
          )}
          {view === "track" && <TrackView complaints={complaints} />}
          {view === "dashboard" && (
            <DashboardView
              complaints={complaints}
              updateStatus={updateComplaintStatus}
            />
          )}
        </div>

        {/* Toast Notifications Container */}
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-xl shadow-lg border flex items-center gap-3 animate-fadeIn text-sm font-medium
              ${
                n.type === "success"
                  ? "bg-green-50 border-green-200 text-green-800"
                  : n.type === "error"
                    ? "bg-red-50 border-red-200 text-red-800"
                    : "bg-blue-50 border-blue-200 text-blue-800"
              }`}
            >
              {n.type === "success" ? (
                <CheckCircle size={18} className="text-green-500" />
              ) : n.type === "error" ? (
                <AlertCircle size={18} className="text-red-500" />
              ) : (
                <Bell size={18} className="text-blue-500 animate-pulse" />
              )}
              {n.msg}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// --- SUB-COMPONENTS ---

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
        isActive
          ? "bg-blue-600 text-white border-l-4 border-blue-400"
          : "text-slate-300 hover:bg-slate-800 hover:text-white border-l-4 border-transparent"
      }`}
    >
      {icon} {label}
    </button>
  );
}

// 1. Submit View (Citizen) - CONNECTED TO ML BACKEND
function SubmitView({ onAdd, goToTrack, complaints, notify }) {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [isListening, setIsListening] = useState(false);
  const [explicitLocation, setExplicitLocation] = useState("");
  const [isLocating, setIsLocating] = useState(false);
  const [duplicateAlert, setDuplicateAlert] = useState(null);
  const [apiError, setApiError] = useState(false);

  // Auto-analyze text using Python ML Backend
  useEffect(() => {
    if (text.length < 10) {
      setAnalysis(null);
      setDuplicateAlert(null);
      setApiError(false);
      return;
    }

    setIsAnalyzing(true);
    const timer = setTimeout(async () => {
      try {
        // CALLING THE FASTAPI BACKEND
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/predict`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text }),
          },
        );

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        setAnalysis({
          category: data.category,
          priority: data.priority,
          department: data.department,
          location:
            data.location !== "Unknown" ? data.location : "Detecting...",
          language: /[\u0B80-\u0BFF]/.test(text)
            ? "Tamil"
            : /[\u0C00-\u0C7F]/.test(text)
              ? "Telugu"
              : "English", // Updated with Telugu Unicode
          confidence: 94, // Mocked for UI since LinearSVC doesn't return probability directly
        });
        setApiError(false);
      } catch (error) {
        console.warn(
          "Backend API not reachable. Using fallback heuristic.",
          error,
        );
        setApiError(true);
        // GRACEFUL FALLBACK (So the UI preview still works if Python server is off)
        const lowerText = text.toLowerCase();
        const isEmergency =
          lowerText.includes("emergency") ||
          lowerText.includes("fire") ||
          lowerText.includes("accident") ||
          lowerText.includes("వెంటనే") ||
          lowerText.includes("ప్రమాదం") ||
          lowerText.includes("udane");

        let categoryFallback = "Roads";
        let deptFallback = "General Admin (Fallback)";

        // Multilingual Fallback Logic
        if (
          lowerText.match(
            /(water|thanni|தண்ணீர்|குடிநீர்|నీరు|త్రాగునీరు|pipe|drainage)/,
          )
        ) {
          categoryFallback = "Water";
          deptFallback = "Metro Water (Fallback)";
        } else if (
          lowerText.match(
            /(fire|emergency|police|தீ|ஆபத்து|ప్రమాదం|అగ్ని|theft)/,
          )
        ) {
          categoryFallback = "Public_Safety";
          deptFallback = "Police/Fire (Fallback)";
        } else if (
          lowerText.match(/(garbage|waste|kuppai|குப்பை|చెత్త|smell|bin)/)
        ) {
          categoryFallback = "Sanitation";
          deptFallback = "Solid Waste (Fallback)";
        } else if (
          lowerText.match(/(electricity|current|power|மின்சாரம்|కరెంట్|light)/)
        ) {
          categoryFallback = "Electricity";
          deptFallback = "Electricity Board (Fallback)";
        } else if (
          lowerText.match(
            /(hospital|doctor|fever|health|மருத்துவம்|ఆసుపత్రి|జ్వరం)/,
          )
        ) {
          categoryFallback = "Healthcare";
          deptFallback = "Health Dept (Fallback)";
        } else {
          categoryFallback = "Roads";
          deptFallback = "Highways Dept (Fallback)";
        }

        setAnalysis({
          category: categoryFallback,
          priority: isEmergency ? "High" : "Medium",
          department: deptFallback,
          location: "Auto-detected",
          language: /[\u0C00-\u0C7F]/.test(text)
            ? "Telugu"
            : /[\u0B80-\u0BFF]/.test(text)
              ? "Tamil"
              : "English/Tanglish",
          confidence: 85,
        });
      } finally {
        setIsAnalyzing(false);
      }
    }, 300); // Reduced delay from 1000ms to 300ms for lightning-fast UI updates

    return () => clearTimeout(timer);
  }, [text]);

  const handleVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      notify("Voice input not supported in this browser.", "error");
      return;
    }

    if (isListening) return;

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      setIsListening(false);
      notify("Voice captured successfully", "success");
    };
    recognition.onerror = () => {
      setIsListening(false);
      notify("Voice recognition failed.", "error");
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const handleGetLocation = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      notify("Geolocation is not supported", "error");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lng = position.coords.longitude.toFixed(4);
        setExplicitLocation(`GPS: ${lat}, ${lng}`);
        notify("Location pinned via GPS", "success");
        setIsLocating(false);
      },
      () => {
        notify("Failed to get location.", "error");
        setIsLocating(false);
      },
    );
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!analysis) return;

    const finalLocation = explicitLocation || analysis.location;

    // Strict Duplicate Detection Logic (No Override Allowed)
    const duplicate = complaints.find(
      (c) =>
        c.category === analysis.category &&
        c.status !== "Resolved" &&
        (c.location === finalLocation || c.location === analysis.location),
    );

    if (duplicate) {
      setDuplicateAlert(duplicate);
      return; // Hard stop, submission blocked.
    }

    const newComplaint = {
      id: `CMP-${Math.floor(Math.random() * 9000) + 1000}`,
      text,
      ...analysis,
      location: finalLocation,
      status: "Pending",
      date: new Date().toISOString(),
    };

    onAdd(newComplaint);
    setIsSubmitted(true);
    setText("");
    setAnalysis(null);
    setExplicitLocation("");
    setDuplicateAlert(null);
  };

  const handleClearDuplicate = () => {
    setDuplicateAlert(null);
    setText("");
    setAnalysis(null);
    setExplicitLocation("");
  };

  const insertSample = (type) => {
    if (type === "ta")
      setText(
        "எங்கள் பகுதியில் 3 நாட்களாக குடிநீர் வரவில்லை. தயவுசெய்து உடனடியாக நடவடிக்கை எடுக்கவும்.",
      );
    else if (type === "te")
      setText(
        "మా వీధిలో 3 రోజులుగా త్రాగునీరు రావడం లేదు. దయచేసి వెంటనే చర్య తీసుకోండి.",
      );
    else
      setText(
        "There is a huge fire emergency near the central market, please send help immediately!",
      );
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center max-w-2xl mx-auto mt-10">
        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Complaint Registered!
        </h2>
        <p className="text-gray-500 mb-6">
          Our ML model has successfully routed your issue.
        </p>
        <button
          onClick={goToTrack}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Track Status
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">File a Grievance</h2>
          <p className="text-gray-500 mt-2">
            Describe your issue. Connected to FastAPI Python Backend.
          </p>
        </div>
        {apiError && (
          <div className="bg-red-50 text-red-600 text-xs px-3 py-2 rounded-lg flex items-center gap-2 border border-red-200">
            <ServerCrash size={14} /> Backend Offline. Using fallback UI.
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
          >
            {duplicateAlert && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex flex-col gap-3 animate-fadeIn">
                <div className="flex items-start gap-3 text-red-800">
                  <AlertTriangle
                    className="shrink-0 mt-0.5 text-red-500"
                    size={20}
                  />
                  <div>
                    <h4 className="font-bold text-sm">
                      Duplicate Submission Blocked!
                    </h4>
                    <p className="text-xs mt-1">
                      An active issue for this category and location is already
                      being handled: <br />
                      <strong className="text-red-900">
                        "{duplicateAlert.text.substring(0, 40)}..." (
                        {duplicateAlert.id})
                      </strong>
                    </p>
                    <p className="text-xs mt-2 font-medium">
                      Please track the existing ticket. Duplicate data cannot be
                      accepted.
                    </p>
                  </div>
                </div>
                <div className="flex mt-2">
                  <button
                    type="button"
                    onClick={handleClearDuplicate}
                    className="text-xs w-full bg-white border border-red-200 hover:bg-red-100 text-red-800 px-3 py-2 rounded-lg font-bold transition"
                  >
                    Acknowledge & Clear Form
                  </button>
                </div>
              </div>
            )}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Issue Description
            </label>
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="E.g., Huge pothole near Anna Nagar causes accidents..."
                className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700"
                required
              />
              <button
                type="button"
                onClick={handleVoiceInput}
                className={`absolute bottom-4 right-4 p-2 rounded-full shadow-sm border transition ${isListening ? "bg-red-100 border-red-200 text-red-500 animate-pulse" : "bg-white border-gray-200 text-gray-500 hover:text-blue-600"}`}
                title="Voice Input"
              >
                <Mic size={20} />
              </button>
            </div>

            <div className="mt-4 mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location Tagging
              </label>
              <div className="flex flex-wrap gap-2 items-center">
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={isLocating}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-lg font-medium transition w-full md:w-auto"
                >
                  <Crosshair
                    size={16}
                    className={isLocating ? "animate-spin" : ""}
                  />{" "}
                  {isLocating ? "Pinpointing GPS..." : "Use GPS Location"}
                </button>
                {explicitLocation && (
                  <div className="text-xs font-bold text-green-600 flex items-center gap-1 bg-green-50 px-3 py-2 rounded-lg border border-green-200">
                    <MapPin size={14} /> {explicitLocation}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-3 mb-6 flex-wrap">
              <span className="text-xs text-gray-400 my-auto">
                Test Samples:
              </span>
              <button
                type="button"
                onClick={() => insertSample("en")}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600"
              >
                English Data
              </button>
              <button
                type="button"
                onClick={() => insertSample("te")}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600"
              >
                Telugu Data
              </button>
              <button
                type="button"
                onClick={() => insertSample("ta")}
                className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full text-gray-600"
              >
                Tamil Data
              </button>
            </div>

            <button
              type="submit"
              disabled={!text || isAnalyzing || !analysis || !!duplicateAlert}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                !text || isAnalyzing || !analysis || !!duplicateAlert
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-md"
              }`}
            >
              {isAnalyzing ? (
                <span className="animate-pulse">Querying ML API...</span>
              ) : (
                <>
                  <Send size={18} /> Submit to Backend
                </>
              )}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-slate-900 rounded-2xl p-6 shadow-lg text-white h-full border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-blue-500 opacity-10 rounded-full blur-2xl"></div>

            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Activity size={20} className="text-blue-400" /> API Analysis
            </h3>

            {!text ? (
              <div className="text-slate-400 text-sm text-center mt-10">
                Start typing to trigger API request to ML Model...
              </div>
            ) : isAnalyzing ? (
              <div className="flex flex-col items-center justify-center mt-10 gap-3">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-slate-300">
                  Awaiting JSON response...
                </span>
              </div>
            ) : analysis ? (
              <div className="space-y-4 animate-fadeIn">
                <AnalysisRow
                  label="Category Predict"
                  value={analysis.category}
                  highlight
                />
                <AnalysisRow
                  label="Priority Predict"
                  value={analysis.priority}
                  color={
                    analysis.priority === "High"
                      ? "text-red-400"
                      : analysis.priority === "Medium"
                        ? "text-yellow-400"
                        : "text-green-400"
                  }
                />
                <AnalysisRow
                  label="Department Map"
                  value={analysis.department}
                />
                <AnalysisRow
                  label="Extracted Loc"
                  value={explicitLocation || analysis.location}
                  color={explicitLocation ? "text-green-400" : "text-white"}
                />

                <div className="mt-6 pt-4 border-t border-slate-700">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">Model Confidence</span>
                    <span className="text-blue-400">
                      {analysis.confidence}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${analysis.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalysisRow({ label, value, highlight, color = "text-white" }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-slate-400 uppercase tracking-wider">
        {label}
      </span>
      <span
        className={`font-medium ${highlight ? "text-blue-400 text-lg" : color}`}
      >
        {value}
      </span>
    </div>
  );
}

// 2. Track View (Citizen)
function TrackView({ complaints }) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">My Complaints</h2>
        <p className="text-gray-500 mt-2">
          Track the real-time status of your submitted grievances.
        </p>
      </div>

      <div className="space-y-4">
        {complaints.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-2xl border border-gray-100">
            <FileText className="mx-auto text-gray-300 mb-3" size={40} />
            <p className="text-gray-500">No complaints found.</p>
          </div>
        ) : (
          complaints.map((comp) => (
            <div
              key={comp.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-1 rounded">
                      {comp.id}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock size={12} />{" "}
                      {new Date(comp.date).toLocaleDateString()}
                    </span>
                    <PriorityBadge priority={comp.priority} />
                  </div>
                  <p className="text-gray-800 font-medium mb-3">{comp.text}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin size={14} className="text-blue-500" />{" "}
                      {comp.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Settings size={14} className="text-slate-500" />{" "}
                      {comp.department}
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-48 bg-gray-50 p-4 rounded-xl border border-gray-100 shrink-0">
                  <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-2">
                    Status
                  </p>
                  <StatusBadge status={comp.status} />

                  <div className="mt-4 flex justify-between items-center relative">
                    <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-200 -z-10"></div>
                    <div
                      className={`w-3 h-3 rounded-full z-10 ${comp.status === "Pending" || comp.status === "In Progress" || comp.status === "Resolved" ? "bg-blue-500" : "bg-gray-300"}`}
                    ></div>
                    <div
                      className={`w-3 h-3 rounded-full z-10 ${comp.status === "In Progress" || comp.status === "Resolved" ? "bg-blue-500" : "bg-gray-300"}`}
                    ></div>
                    <div
                      className={`w-3 h-3 rounded-full z-10 ${comp.status === "Resolved" ? "bg-green-500" : "bg-gray-300"}`}
                    ></div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-medium">
                    <span>Filed</span>
                    <span>Action</span>
                    <span>Done</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// 3. Admin Dashboard View
function DashboardView({ complaints, updateStatus }) {
  const total = complaints.length;
  const resolved = complaints.filter((c) => c.status === "Resolved").length;
  const inProgress = complaints.filter(
    (c) => c.status === "In Progress",
  ).length;

  const categoryCounts = complaints.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});

  const priorityCounts = complaints.reduce((acc, c) => {
    acc[c.priority] = (acc[c.priority] || 0) + 1;
    return acc;
  }, {});

  // --- RESOLUTION TIME LOGIC ---
  const calculateAvgResolutionTime = () => {
    const resolvedComplaints = complaints.filter(
      (c) => c.status === "Resolved" && c.resolvedDate,
    );
    if (resolvedComplaints.length === 0) return "N/A";

    const totalMs = resolvedComplaints.reduce((acc, c) => {
      return acc + (new Date(c.resolvedDate) - new Date(c.date));
    }, 0);

    const avgHours = totalMs / resolvedComplaints.length / (1000 * 60 * 60);
    if (avgHours < 24) return `${Math.round(avgHours)} hrs`;
    return `${Math.round(avgHours / 24)} days`;
  };

  // --- DEPARTMENT PERFORMANCE LOGIC ---
  const allDepartments = [...new Set(complaints.map((c) => c.department))];
  const departmentPerformance = allDepartments
    .map((dept) => {
      const deptComplaints = complaints.filter((c) => c.department === dept);
      const totalDept = deptComplaints.length;
      const resolvedDept = deptComplaints.filter(
        (c) => c.status === "Resolved",
      ).length;
      const resolutionRate =
        totalDept > 0 ? Math.round((resolvedDept / totalDept) * 100) : 0;
      return {
        name: dept,
        total: totalDept,
        resolved: resolvedDept,
        rate: resolutionRate,
      };
    })
    .sort((a, b) => b.rate - a.rate); // Sort by highest performing

  // --- HEATMAP LOGIC ---
  const locations = [...new Set(complaints.map((c) => c.location))];
  const heatmapCategories = [
    "Water",
    "Electricity",
    "Roads",
    "Public_Safety",
    "Healthcare",
    "Sanitation",
  ];

  // Create matrix and find max value for color intensity scaling
  let maxHeatmapValue = 0;
  const heatmapMatrix = locations.map((loc) => {
    const row = { location: loc };
    heatmapCategories.forEach((cat) => {
      const count = complaints.filter(
        (c) => c.location === loc && c.category === cat,
      ).length;
      row[cat] = count;
      if (count > maxHeatmapValue) maxHeatmapValue = count;
    });
    return row;
  });

  // --- TREND PREDICTION LOGIC ---
  // Group complaints by Location + Category to find frequent local hotspots
  const hotspots = complaints.reduce((acc, c) => {
    // Standardize text to match slightly varying location names if needed
    const key = `${c.category}_${c.location.toUpperCase()}`;
    if (!acc[key]) {
      acc[key] = {
        category: c.category,
        location: c.location,
        count: 0,
        latestDate: c.date,
      };
    }
    acc[key].count += 1;
    if (new Date(c.date) > new Date(acc[key].latestDate))
      acc[key].latestDate = c.date;
    return acc;
  }, {});

  // Get top 3 trending issues
  const trendingIssues = Object.values(hotspots)
    .filter((item) => item.count >= 2) // Must have at least 2 reports to be a "Trend"
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  const getPredictionMessage = (category) => {
    switch (category) {
      case "Water":
        return "Possible main pipe burst or systemic supply failure. Immediate inspection advised.";
      case "Roads":
        return "Rapid infrastructure deterioration detected. High risk of accidents. Patching required.";
      case "Electricity":
        return "Grid overload or failing transformer in this sector. Preventative maintenance needed.";
      case "Public_Safety":
        return "Crime/Incident hotspot detected. Suggest increasing local patrols.";
      case "Sanitation":
        return "Waste accumulation critical. High disease outbreak risk. Dispatch extra trucks.";
      case "Healthcare":
        return "Surge in medical complaints. Potential localized outbreak or clinic understaffing.";
      default:
        return "Recurring issue detected. Investigate root cause to prevent escalation.";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Governance Analytics
          </h2>
          <p className="text-gray-500 mt-1">
            Real-time department performance & issue tracking.
          </p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium shadow-sm mt-4 md:mt-0 flex items-center gap-2">
          <FileText size={16} /> Export Report
        </button>
      </div>

      {/* Top KPI Cards (Updated with Avg Resolution Time) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <KPICard
          title="Total Complaints"
          value={total}
          color="text-blue-600"
          bg="bg-blue-50"
          icon={<FileText />}
        />
        <KPICard
          title="Resolved"
          value={resolved}
          color="text-green-600"
          bg="bg-green-50"
          icon={<CheckCircle />}
        />
        <KPICard
          title="Avg Resolution"
          value={calculateAvgResolutionTime()}
          color="text-indigo-600"
          bg="bg-indigo-50"
          icon={<Timer />}
        />
        <KPICard
          title="In Progress"
          value={inProgress}
          color="text-yellow-600"
          bg="bg-yellow-50"
          icon={<Activity />}
        />
        <KPICard
          title="High Priority"
          value={priorityCounts["High"] || 0}
          color="text-red-600"
          bg="bg-red-50"
          icon={<AlertCircle />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar Chart for Categories */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">
            Issues by Category
          </h3>
          <div className="space-y-4">
            {[
              "Water",
              "Electricity",
              "Roads",
              "Public_Safety",
              "Healthcare",
              "Sanitation",
            ].map((cat) => {
              const count = categoryCounts[cat] || 0;
              const percentage = total > 0 ? (count / total) * 100 : 0;
              return (
                <div key={cat} className="flex items-center gap-4">
                  <div className="w-32 text-sm font-medium text-gray-600 flex items-center gap-2">
                    {getCategoryIcon(cat)} {cat.replace("_", " ")}
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-full h-4 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getCategoryColor(cat)}`}
                      style={{
                        width: `${percentage}%`,
                        transition: "width 1s ease-out",
                      }}
                    ></div>
                  </div>
                  <div className="w-10 text-right text-sm font-bold text-gray-700">
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priorities Breakdown */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Urgency Map</h3>
          <div className="flex flex-col gap-4">
            <PriorityStat
              label="High Priority"
              count={priorityCounts["High"] || 0}
              total={total}
              color="bg-red-500"
            />
            <PriorityStat
              label="Medium Priority"
              count={priorityCounts["Medium"] || 0}
              total={total}
              color="bg-yellow-500"
            />
            <PriorityStat
              label="Low Priority"
              count={priorityCounts["Low"] || 0}
              total={total}
              color="bg-green-500"
            />
          </div>
        </div>
      </div>

      {/* NEW: Department Performance & Heatmap Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Performance */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6">
            <Target className="text-blue-500" size={20} />
            <h3 className="text-lg font-bold text-gray-800">
              Department Resolution Rate
            </h3>
          </div>
          <div className="space-y-5">
            {departmentPerformance.map((dept, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-1">
                  <span
                    className="font-semibold text-gray-700 truncate pr-4"
                    title={dept.name}
                  >
                    {dept.name}
                  </span>
                  <span className="text-gray-500 font-medium whitespace-nowrap">
                    {dept.rate}% ({dept.resolved}/{dept.total})
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${dept.rate >= 75 ? "bg-green-500" : dept.rate >= 40 ? "bg-yellow-500" : "bg-red-500"}`}
                    style={{
                      width: `${dept.rate}%`,
                      transition: "width 1s ease-out",
                    }}
                  ></div>
                </div>
              </div>
            ))}
            {departmentPerformance.length === 0 && (
              <p className="text-sm text-gray-500">
                No department data available.
              </p>
            )}
          </div>
        </div>

        {/* Complaint Heatmap */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <div className="flex items-center gap-2 mb-6">
            <Map className="text-rose-500" size={20} />
            <h3 className="text-lg font-bold text-gray-800">
              Location vs. Issue Heatmap
            </h3>
          </div>
          <table className="w-full text-sm text-left">
            <thead>
              <tr>
                <th className="pb-3 text-gray-500 font-medium">Location</th>
                {heatmapCategories.map((cat) => (
                  <th
                    key={cat}
                    className="pb-3 text-center"
                    title={cat.replace("_", " ")}
                  >
                    <div className="flex justify-center">
                      {getCategoryIcon(cat, 16)}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatmapMatrix.map((row, idx) => (
                <tr key={idx} className="border-t border-gray-50">
                  <td
                    className="py-3 font-medium text-gray-700 truncate pr-4 max-w-[120px]"
                    title={row.location}
                  >
                    {row.location}
                  </td>
                  {heatmapCategories.map((cat) => {
                    const val = row[cat];
                    // Calculate opacity based on max value (min 0.05 so empty cells are visible)
                    const opacity =
                      val > 0 ? Math.max(0.2, val / maxHeatmapValue) : 0;
                    return (
                      <td key={cat} className="p-1">
                        <div
                          className={`h-8 w-full rounded flex items-center justify-center font-bold text-xs ${val > 0 ? "text-rose-900" : "text-transparent"}`}
                          style={{
                            backgroundColor: `rgba(244, 63, 94, ${opacity})`,
                          }} // rose-500 rgb
                          title={`${val} issues`}
                        >
                          {val > 0 ? val : ""}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Predictive Insights & Trends */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-purple-500">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-purple-500" size={24} />
          <h3 className="text-lg font-bold text-gray-800">
            AI Predictive Insights & Hotspots
          </h3>
        </div>

        {trendingIssues.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingIssues.map((trend, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-purple-100 bg-purple-50/50 flex flex-col gap-3 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2 text-purple-900 font-bold text-sm">
                    <Flame
                      size={18}
                      className="text-orange-500 animate-pulse"
                    />
                    {trend.category.replace("_", " ")} in {trend.location}
                  </div>
                  <span className="bg-white text-purple-700 text-xs font-bold px-2.5 py-1 rounded-full border border-purple-200 shadow-sm">
                    {trend.count} Incidents
                  </span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-purple-100 text-xs text-purple-700 leading-relaxed">
                  <Lightbulb
                    size={14}
                    className="inline mr-1 text-purple-500"
                  />
                  <strong>Prediction:</strong>{" "}
                  {getPredictionMessage(trend.category)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500 text-sm">
            <Activity className="mx-auto text-gray-300 mb-2" size={32} />
            No significant trends or recurring hotspots detected yet.
          </div>
        )}
      </div>

      {/* Admin Action Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-800">
            Live Complaint Feed
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="p-4 font-medium">ID / Date</th>
                <th className="p-4 font-medium">Issue</th>
                <th className="p-4 font-medium">Category / Dept</th>
                <th className="p-4 font-medium">Priority</th>
                <th className="p-4 font-medium">Status & Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {complaints.map((comp) => (
                <tr key={comp.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-bold text-gray-800 text-sm">
                      {comp.id}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(comp.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4 max-w-xs">
                    <div
                      className="text-sm text-gray-800 truncate"
                      title={comp.text}
                    >
                      {comp.text}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <MapPin size={12} /> {comp.location}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium text-gray-800 flex items-center gap-1">
                      {getCategoryIcon(comp.category, 14)}{" "}
                      {comp.category.replace("_", " ")}
                    </div>
                    <div
                      className="text-xs text-gray-500 mt-1 max-w-[150px] truncate"
                      title={comp.department}
                    >
                      {comp.department}
                    </div>
                  </td>
                  <td className="p-4">
                    <PriorityBadge priority={comp.priority} />
                  </td>
                  <td className="p-4">
                    <select
                      value={comp.status}
                      onChange={(e) => updateStatus(comp.id, e.target.value)}
                      className={`text-sm font-medium rounded-lg px-3 py-1.5 border appearance-none cursor-pointer pr-8
                        ${
                          comp.status === "Pending"
                            ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                            : comp.status === "In Progress"
                              ? "bg-blue-50 text-blue-700 border-blue-200"
                              : "bg-green-50 text-green-700 border-green-200"
                        }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {complaints.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No active complaints.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- UTILITY COMPONENTS ---
function KPICard({ title, value, color, bg, icon }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ${color}`}
      >
        {icon}
      </div>
      <div>
        <div className="text-sm font-medium text-gray-500">{title}</div>
        <div
          className={`text-2xl font-bold ${color.replace("text-", "text-gray-900")}`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}

function PriorityStat({ label, count, total, color }) {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-500">
          {count} ({Math.round(percentage)}%)
        </span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    High: "bg-red-100 text-red-700 border-red-200",
    Medium: "bg-orange-100 text-orange-700 border-orange-200",
    Low: "bg-green-100 text-green-700 border-green-200",
  };
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[priority] || styles.Medium}`}
    >
      {priority || "Medium"}
    </span>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
  };
  return (
    <span
      className={`px-3 py-1 rounded-lg text-sm font-bold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function getCategoryIcon(category, size = 16) {
  switch (category) {
    case "Water":
      return <Droplets size={size} className="text-blue-500" />;
    case "Electricity":
      return <Zap size={size} className="text-yellow-500" />;
    case "Roads":
      return <MapIcon size={size} className="text-slate-500" />;
    case "Public_Safety":
      return <ShieldAlert size={size} className="text-red-500" />;
    case "Healthcare":
      return <HealthIcon size={size} className="text-teal-500" />;
    case "Sanitation":
      return <Trash2 size={size} className="text-emerald-500" />;
    default:
      return <MoreHorizontal size={size} className="text-gray-500" />;
  }
}

function getCategoryColor(category) {
  switch (category) {
    case "Water":
      return "bg-blue-500";
    case "Electricity":
      return "bg-yellow-500";
    case "Roads":
      return "bg-slate-500";
    case "Public_Safety":
      return "bg-red-500";
    case "Healthcare":
      return "bg-teal-500";
    case "Sanitation":
      return "bg-emerald-500";
    default:
      return "bg-gray-400";
  }
}
