import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Authentication (Verification logic)
  app.post("/api/auth/verify", (req, res) => {
    const { token } = req.body;
    if (!token) return res.status(401).json({ error: "No token provided" });
    // In a real app, verify Firebase ID Token here
    res.json({ status: "verified", user: { id: "test-user", email: "user@example.com" } });
  });

  // API Route: Personalized Recommendations
  app.get("/api/movies/recommendations", (req, res) => {
    // Logic for personalized recommendations based on profile history
    // Returns a curated list of movie IDs/metadata
    const recommendations = [
      { id: "1", title: "Inception", category: "Sci-Fi", rating: "8.8" },
      { id: "2", title: "Interstellar", category: "Sci-Fi", rating: "8.7" },
      { id: "3", title: "The Dark Knight", category: "Action", rating: "9.0" },
    ];
    res.json(recommendations);
  });

  // API Route: Streaming Manifest Resolver (DRM Config)
  app.get("/api/movies/:id/stream", (req, res) => {
    const { id } = req.params;
    // Resolve stream URL and provide DRM configuration (Widevine/FairPlay)
    res.json({
      manifestUrl: "https://storage.googleapis.com/shaka-demo-assets/sintel/dash.mpd",
      drm: {
        widevine: {
          licenseServerUrl: "https://cwip-shaka-proxy.appspot.com/proxy"
        }
      }
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
