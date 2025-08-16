import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const events = await Event.findAll();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});
router.put("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        await event.update(req.body);
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        await event.destroy();
        res.json({ message: "Xóa thành công" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});

export default router;