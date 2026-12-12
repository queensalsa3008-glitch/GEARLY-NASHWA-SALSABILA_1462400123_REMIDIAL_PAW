
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import menuRoutes from "./routes/menu.routes";

const app = express();

// Middleware CORS dan JSON
app.use(cors());
app.use(express.json());

// Endpoint untuk mengecek API
app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "API Kafe aktif.",
  });
});

// Route autentikasi dan menu
app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);

export default app;
