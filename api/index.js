// Vercel serverless entry: every /api/* request is rewritten here (see vercel.json).
// The static React build (client/dist) is served by Vercel's CDN.
import app from "../server/src/app.js";

export default app;
