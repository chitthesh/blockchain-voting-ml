import path from "path";
import { execFile } from "child_process";

export default function handler(req, res) {
  const pythonPath =
    "C:\\Users\\harsh\\AppData\\Local\\Programs\\Python\\Python311\\python.exe";

  const scriptPath = path.join(process.cwd(), "ml", "fraud.py");

  execFile(pythonPath, [scriptPath], (error, stdout, stderr) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    if (stderr) {
      console.error(stderr);
    }

    // ALWAYS respond
    return res.status(200).json({
      output: stdout || "ML executed successfully, no anomalies detected",
    });
  });
}
