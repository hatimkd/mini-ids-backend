import express from "express";
import Log from "../models/Log.js";

const router = express.Router();

// === Route appelée par TON SCRIPT BASH ===
router.post("/receive", async (req, res) => {
    try {
        const log = await Log.create(req.body);
        return res.json({ message: "Log reçu", log });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

// === Pour le Dashboard React ===
router.get("/", async (req, res) => {
    try {
        const logs = await Log.find().sort({ createdAt: -1 });
        res.json(logs);
    } 
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
