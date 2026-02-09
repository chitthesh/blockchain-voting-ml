import connectDB from "../../lib/mongodb";
import Vote from "../../modules/Vote";

export default async function handler(req, res) {
  await connectDB();
  const votes = await Vote.find();
  res.json(votes);
}
