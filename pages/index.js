import { useState, useEffect } from "react";

/* ---------- DEVICE FINGERPRINT (SSR SAFE) ---------- */
function getDeviceFingerprint() {
  if (typeof window === "undefined") return "server"; // SSR safety

  const data = {
    userAgent: navigator.userAgent,
    screen: `${window.screen.width}x${window.screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    platform: navigator.platform,
  };

  // simple, privacy-safe fingerprint
  return btoa(JSON.stringify(data));
}

export default function Home() {
  const [voterId, setVoterId] = useState("");
  const [candidate, setCandidate] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitVote() {
    // ✅ validation
    if (!voterId || !candidate) {
      setMsg("❌ Please fill all fields");
      return;
    }

    setLoading(true);
    setMsg("Submitting vote...");

    try {
      const deviceFingerprint = getDeviceFingerprint();

      const res = await fetch("/api/vote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          voterId,
          candidate,
          deviceFingerprint,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setMsg("✅ Vote submitted successfully");
        setVoterId("");
        setCandidate("");
      } else {
        setMsg(data.error || "❌ Vote failed");
      }
    } catch (err) {
      setMsg("❌ Server error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 40, maxWidth: 400, margin: "auto" }}>
      <h1>Blockchain Voting</h1>

      <input
        placeholder="Student ID"
        value={voterId}
        onChange={(e) => setVoterId(e.target.value)}
        style={{ width: "100%", padding: 10 }}
      />

      <br /><br />

      <select
        value={candidate}
        onChange={(e) => setCandidate(e.target.value)}
        style={{ width: "100%", padding: 10 }}
      >
        <option value="">Select Candidate</option>
        <option value="A">Candidate A</option>
        <option value="B">Candidate B</option>
      </select>

      <br /><br />

      <button
        onClick={submitVote}
        disabled={loading}
        style={{ width: "100%", padding: 10 }}
      >
        {loading ? "Submitting..." : "Vote"}
      </button>

      <p>{msg}</p>

      <hr />

      <a href="/admin">Admin Dashboard</a>
    </div>
  );
}
