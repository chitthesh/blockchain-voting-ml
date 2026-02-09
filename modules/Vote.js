import mongoose from "mongoose";

const VoteSchema = new mongoose.Schema({
  voterId: { type: String, unique: true },
  candidate: String,
  deviceFingerprint: String,
  hour: Number,
  hash: String,
  previousHash: String,
  timestamp: Date,


  fraud: { type: Boolean, default: false },
});

export default mongoose.models.Vote || mongoose.model("Vote", VoteSchema);
