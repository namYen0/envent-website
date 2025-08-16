import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// GET /api/events
router.get("/", async (req, res) => {
    try {
        const events = await Event.findAll();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});

export default router;
