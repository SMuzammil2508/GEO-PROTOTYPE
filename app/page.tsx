"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, Label, ResponsiveContainer } from "recharts";
import { Search, Globe, ArrowRight, Loader2 } from "lucide-react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function runAudit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        body: JSON.stringify({ url, keyword }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      alert("Failed to scan. Check if your API Key is in .env.local");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 border-b border-gray-800 pb-6">
          <div className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Globe className="text-white" />
          </div>
          <h1 className="text-2xl font-bold">GEO Optimization Engine</h1>
        </div>

        {/* Input Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-2xl">
          <form onSubmit={runAudit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Target Website</label>
                <div className="flex items-center bg-black border border-gray-700 rounded-lg px-3 py-2">
                  <Globe className="w-4 h-4 text-gray-500 mr-2" />
                  <input 
                    required
                    type="url"
                    placeholder="https://example.com"
                    className="bg-transparent border-none focus:outline-none text-white w-full"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Search Query</label>
                <div className="flex items-center bg-black border border-gray-700 rounded-lg px-3 py-2">
                  <Search className="w-4 h-4 text-gray-500 mr-2" />
                  <input 
                    required
                    placeholder="e.g. best ai tools"
                    className="bg-transparent border-none focus:outline-none text-white w-full"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button 
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-lg flex items-center justify-center transition-all"
            >
              {loading ? (
                <><Loader2 className="animate-spin mr-2" /> Scanning AI Models...</>
              ) : (
                <><ArrowRight className="mr-2" /> Run GEO Audit</>
              )}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {result && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            {/* Score Card */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center justify-center min-h-[300px]">
              <h3 className="text-gray-400 font-medium mb-4">Visibility Score</h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={[{ value: result.score }, { value: 100 - result.score }]} 
                      innerRadius={60} 
                      outerRadius={80} 
                      startAngle={90} 
                      endAngle={-270} 
                      dataKey="value"
                    >
                      <Cell fill={result.score > 50 ? "#22c55e" : "#ef4444"} />
                      <Cell fill="#374151" />
                      <Label value={`${result.score}%`} position="center" fill="white" style={{ fontSize: "24px", fontWeight: "bold" }} />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {result.score > 50 ? "Excellent Visibility" : "Needs Optimization"}
              </p>
            </div>

            {/* AI Answer Card */}
            <div className="md:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="text-gray-400 font-medium mb-4">AI Model Response</h3>
              <div className="bg-black rounded-lg p-4 text-gray-300 leading-relaxed border border-gray-800">
                {result.answer}
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}