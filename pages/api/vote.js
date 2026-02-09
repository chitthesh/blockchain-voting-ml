import connectDB from "../../lib/mongodb";
import Vote from "../../modules/Vote";
import { createHash } from "../../lib/hash";

export default async function handler(req, res) {
  await connectDB();

  const { voterId, candidate, deviceFingerprint } = req.body;


  // HARD RULE: one vote per voter
  const exists = await Vote.findOne({ voterId });
  if (exists) return res.status(400).json({ error: "Already voted" });

  const ip =
    req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  const device = req.headers["user-agent"];

  const now = new Date();
  const hour = now.getHours();

  const lastVote = await Vote.findOne().sort({ _id: -1 });

const voteData = {
  voterId,
  candidate,
  deviceFingerprint, // MUST be here
  hour: new Date().getHours(),
  timestamp: new Date(),
  previousHash: lastVote?.hash || "GENESIS",
};

voteData.hash = createHash(voteData);
await Vote.create(voteData);


  res.json({ success: true });
}
