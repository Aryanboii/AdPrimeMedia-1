import app from "./app.js";
import { loadConfig } from "./config.js";

const config = loadConfig();

// Local / VPS / Render / Railway: long-running server.
// (On Vercel this file is not used — api/index.js exports the app as a serverless function.)
app.listen(config.port, () => {
  console.log(`Ad Prime Media server on http://localhost:${config.port}`);
  console.log(config.geminiKey ? `Chatbot: Gemini (${config.geminiModel})` : "Chatbot: rule-based fallback (set GEMINI_API_KEY to enable Gemini)");
});
