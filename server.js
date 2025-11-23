import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

// Routes
import authRoutes from "./routes/auth.js";
import logsRoutes from "./routes/logs.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Rate limit (sécurité)
app.use("/api/", rateLimit({
    windowMs: 60 * 1000,
    max: 100,
    message: "Trop de requêtes, réessayez plus tard."
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/logs", logsRoutes);

// Connexion MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✔ MongoDB Atlas connecté"))
    .catch(err => console.log("❌ Erreur MongoDB:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("🚀 Serveur lancé sur le port " + PORT);
});
