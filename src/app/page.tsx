"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    orgName: "",
    eventType: "",
    eventDate: "",
    expectedAttendees: "",
    budget: "",
    venue: "",
    honorees: "",
    honoreeBio: "",
    sponsors: "",
    programHighlights: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.orgName || !form.eventType || !form.eventDate) {
      setError("Please fill in organization name, event type, and date.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) {
        return <h2 key={i} className="text-xl font-bold text-cyan-200 mt-6 mb-2">{trimmed.replace("## ", "")}</h2>;
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={i} className="text-base font-semibold text-cyan-300 mt-4 mb-1">{trimmed.replace("### ", "")}</h3>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return <li key={i} className="text-gray-300 text-sm leading-relaxed ml-4 mb-1">{trimmed.substring(2)}</li>;
      }
      if (trimmed === "") return <br key={i} />;
      return <p key={i} className="text-gray-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl">🎪</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">
              AI Event Planning & Gala Runbook Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Generate comprehensive event runbooks including vendor checklists, day-of schedules, sponsor recognition plans, and post-event action items.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Organization Name *</label>
              <input name="orgName" value={form.orgName} onChange={handleChange} placeholder="Metro Arts Conservancy"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Event Type *</label>
              <select name="eventType" value={form.eventType} onChange={handleChange}
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition">
                <option value="">Select event type</option>
                <option value="gala dinner">Gala / Dinner</option>
                <option value="silent auction">Silent Auction</option>
                <option value="live auction">Live Auction</option>
                <option value="charity run/walk">Charity Run / Walk</option>
                <option value="golf tournament">Golf Tournament</option>
                <option value="breakfast">Breakfast / Luncheon</option>
                <option value="virtual event">Virtual Event</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Event Date *</label>
              <input name="eventDate" value={form.eventDate} onChange={handleChange} placeholder="October 18, 2026"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Expected Attendees</label>
              <input name="expectedAttendees" value={form.expectedAttendees} onChange={handleChange} placeholder="e.g., 250 guests"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Budget</label>
              <input name="budget" value={form.budget} onChange={handleChange} placeholder="e.g., $50,000 total"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Venue</label>
            <input name="venue" value={form.venue} onChange={handleChange} placeholder="e.g., Grand Ballroom, Riverside Hotel, 123 Main St, Chicago"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Honorees / Award Recipients</label>
            <input name="honorees" value={form.honorees} onChange={handleChange} placeholder="e.g., Dr. Eleanor Wright (Lifetime Achievement), Smith Family Foundation"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Sponsors</label>
            <input name="sponsors" value={form.sponsors} onChange={handleChange} placeholder="e.g., ABC Corp (Platinum), Local Bank (Gold), Law Firm LLC (Silver)"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-cyan-300 uppercase tracking-wider mb-1.5">Program Highlights</label>
            <textarea name="programHighlights" value={form.programHighlights} onChange={handleChange} rows={2}
              placeholder="e.g., Keynote speaker, live music, paddle raise, video tribute, silent auction of 40 items"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition resize-none" />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-900/30 text-sm">
            {loading ? "Generating Event Runbook..." : "Generate Event Planning Runbook"}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-cyan-300">Generated Event Runbook</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-gray-400 hover:text-cyan-300 transition">📋 Copy</button>
            </div>
            <div className="space-y-0.5">{renderMarkdown(result)}</div>
          </div>
        )}
      </div>
    </main>
  );
}
