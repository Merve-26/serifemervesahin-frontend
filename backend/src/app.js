import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN
}));
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2416501006"
  });
});

app.use("/events", eventRoutes);
app.use("/auth", authRoutes);


// Bulunamayan adresler
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: "Route not found"
    }
  });
});

// Genel hata yakalama middleware'i
app.use((err, req, res, next) => {
  console.error(err.message);

  res.status(500).json({
    error: {
      message: "Internal Server Error"
    }
  });
});

export default app;