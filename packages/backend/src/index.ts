import express from "express";
import cors from "cors";
import { createServer } from "http";
import authRoutes from "./routes/auth.js";
import configRoutes, { setWebSocketServer } from "./routes/config.js";
import { createWebSocketServer } from "./websocket/server.js";
import { apiLimiter } from "./middleware/rate-limit.js";

const app = express();
const httpServer = createServer(app);
const wss = createWebSocketServer(httpServer);

// Set WebSocket server instance for config routes
setWebSocketServer(wss);

const PORT = process.env.PORT || 3001;

// CORS configuration
const corsOptions = {
  origin: [
    "http://localhost:3002", // Admin app
    "http://localhost:3003", // Frontend app
    "http://127.0.0.1:3002",
    "http://127.0.0.1:3003",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.use(express.json());

// Apply general rate limiting to all routes
app.use("/api", apiLimiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/config", configRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket server running on ws://localhost:${PORT}/ws`);
});

