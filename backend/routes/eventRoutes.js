import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const events = await Event.findAll();
        res.json(events);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi lấy danh sách sự kiện", error: error.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { title, description, location, date, max_participants } = req.body;
        const event = await Event.create({ title, description, location, date, max_participants });
        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi tạo sự kiện", error: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        }
        const { title, description, location, date, max_participants } = req.body;
        await event.update({ title, description, location, date, max_participants });
        res.json(event);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi cập nhật sự kiện", error: error.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        }
        await event.destroy();
        res.json({ message: "Xóa thành công" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server khi xóa sự kiện", error: error.message });
    }
});

export default router;