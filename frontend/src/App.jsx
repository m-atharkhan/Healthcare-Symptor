import { useState, useEffect } from "react";

const BACKEND = "http://localhost:5000";

function severityColor(s = "") {
  const low = s.toLowerCase();
  if (low.includes("low")) return "bg-green-100 text-green-700 border-green-200";
  if (low.includes("high")) return "bg-red-100 text-red-700 border-red-200";
  return "bg-amber-100 text-amber-700 border-amber-200";
}

function dotColor(s = "") {
  const low = s.toLowerCase();
  if (low.includes("low")) return "bg-green-600";
  if (low.includes("high")) return "bg-red-600";
  return "bg-amber-500";
}

function timeAgo(dateStr) {
  if (!dateStr) return "";
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 60000);
  if (diff < 1) return "just now";
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return `${Math.floor(diff / 1440)}d ago`;
}

export default function App() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      const res = await fetch(`${BACKEND}/history`);
      setHistory(await res.json());
    } catch {}
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleAnalyze = async () => {
    if (!symptoms.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`${BACKEND}/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms }),
      });

      const json = await res.json();
      setResult(json.result);
      setSymptoms("");
      fetchHistory();
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E8] px-4 py-10">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-[11px] tracking-widest uppercase bg-amber-100 text-amber-600 px-4 py-1 rounded-full border border-amber-200">
            <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
            AI-Assisted · Not Medical Advice
          </div>

          <h1 className="text-4xl font-serif">
            Symptom <span className="italic text-amber-600">Analysis</span>
          </h1>

          <p className="text-sm text-gray-600">
            Describe what you're experiencing for an AI-powered assessment.
          </p>
        </div>

        {/* Input */}
        <div className="bg-[#FDFAF5] border border-black/10 rounded-2xl p-6 shadow-sm space-y-4">
          <p className="text-xs uppercase tracking-widest text-gray-400">
            Describe your symptoms
          </p>

          <textarea
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="w-full h-32 p-4 rounded-lg border border-black/20 bg-[#F5F0E8] outline-none focus:border-amber-500 text-sm"
            placeholder="e.g. headache, fever..."
          />

          <div className="text-xs text-gray-400 text-right">
            {symptoms.length} / 800
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !symptoms.trim()}
            className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-lg text-sm hover:bg-neutral-800 disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
            ) : (
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            )}
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="bg-[#FDFAF5] border border-black/10 rounded-2xl p-6 shadow-sm space-y-5">
            <div className="flex justify-between items-center border-b pb-4">
              <h2 className="text-xl font-serif">Assessment</h2>
              <span className={`px-3 py-1 text-xs rounded-full border ${severityColor(result.severity)}`}>
                {result.severity}
              </span>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                Possible Conditions
              </p>
              <div className="flex flex-wrap gap-2">
                {result.conditions?.map((c, i) => (
                  <span key={i} className="px-3 py-1 border rounded-full text-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                Recommendations
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                {result.recommendations?.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="w-1.5 h-1.5 bg-amber-500 mt-2 rounded-full"></span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t pt-4">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">
                When to See a Doctor
              </p>
              <p className="text-sm text-gray-600">{result.doctorAdvice}</p>
            </div>

            <div className="text-xs text-gray-400 bg-[#F5F0E8] p-3 rounded-lg border-l-2 border-amber-500">
              {result.disclaimer}
            </div>
          </div>
        )}

        {/* History */}
        <div className="bg-[#FDFAF5] border border-black/10 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between mb-4 text-sm text-gray-500">
            <span>Previous Assessments</span>
            <span>{history.length}</span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {history.map((item) => (
              <div
                key={item._id}
                onClick={() => setResult(item.result)}
                className="flex gap-3 p-3 border rounded-lg cursor-pointer hover:border-amber-400"
              >
                <div className={`w-2 h-2 mt-2 rounded-full ${dotColor(item.result?.severity)}`} />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">
                    {item.symptoms.slice(0, 80)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {item.result?.severity}
                  </p>
                </div>
                <div className="text-xs text-gray-400">
                  {timeAgo(item.createdAt)}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}