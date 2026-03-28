import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "DISSOKY API is running" });
  });

  // Mock PayPal Webhook
  app.post("/api/webhooks/paypal", (req, res) => {
    console.log("PayPal Webhook received:", req.body);
    res.status(200).send("OK");
  });

  // Secure Beat Download (Mock)
  app.get("/api/download/:beatId", (req, res) => {
    // In a real app, verify JWT and order status here
    res.json({ downloadUrl: `https://storage.googleapis.com/dissoky/beats/${req.params.beatId}.zip` });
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
    console.log(`DISSOKY Server running on http://localhost:${PORT}`);
  });
}

startServer();
