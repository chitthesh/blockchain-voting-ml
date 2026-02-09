import { useEffect, useState } from "react";

export default function Admin() {
  const [votes, setVotes] = useState([]);
  const [fraudResult, setFraudResult] = useState("");
  const [loading, setLoading] = useState(false);

  // Load votes on page load
  useEffect(() => {
    fetch("/api/results")
      .then((res) => res.json())
      .then(setVotes)
      .catch(() => setVotes([]));
  }, []);

  // Run ML fraud detection
  async function runFraudDetection() {
    setLoading(true);
    setFraudResult("Running ML fraud detection...");

    try {
      const res = await fetch("/api/fraud");
      const text = await res.text();
      setFraudResult(text || "No suspicious votes detected");
    } catch (err) {
      setFraudResult("❌ Error running fraud detection");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin Dashboard</h1>

      <button onClick={runFraudDetection} disabled={loading}>
        {loading ? "Running..." : "Run Fraud Detection (ML)"}
      </button>

      <pre
        style={{
          background: "#eee",
          padding: 15,
          marginTop: 20,
          whiteSpace: "pre-wrap",
        }}
      >
        {fraudResult}
      </pre>

      <h2>All Votes (Blockchain Records)</h2>

      {votes.length === 0 && <p>No votes yet</p>}

      {votes.map((v, i) => (
        <div
          key={i}
          style={{
            border: "1px solid gray",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <b>Voter ID:</b> {v.voterId}
          <br />

          <b>Candidate:</b> {v.candidate}
          <br />

          <b>Hour:</b> {v.hour}
          <br />

          <b>Device Fingerprint:</b>{" "}
          {v.deviceFingerprint ? "Present" : "Missing"}
          <br />

          <b>Hash:</b> {v.hash}
          <br />

          <b>Previous Hash:</b> {v.previousHash}
        </div>
      ))}
    </div>
  );
}
