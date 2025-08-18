import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// GET: Lấy danh sách sự kiện
router.get("/", async (req, res) => {
    try {
        const events = await Event.findAll();
        res.status(200).json(events);
    } catch (error) {
        console.error("Error fetching events:", error);
        res.status(500).json({ message: "Lỗi server khi lấy danh sách sự kiện", error: error.message });
    }
});

// POST: Tạo sự kiện mới
router.post("/", async (req, res) => {
    try {
        const { title, description, location, date, max_participants } = req.body;
        if (!title || !location || !date) {
            return res.status(400).json({ message: "Thiếu các trường bắt buộc: title, location, date" });
        }
        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return res.status(400).json({ message: "Ngày không hợp lệ" });
        }
        const event = await Event.create({ title, description, location, date: parsedDate, max_participants });
        res.status(201).json(event);
    } catch (error) {
        console.error("Error creating event:", error);
        res.status(500).json({ message: "Lỗi server khi tạo sự kiện", error: error.message });
    }
});

// PUT: Cập nhật sự kiện
router.put("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        }
        const { title, description, location, date, max_participants } = req.body;
        if (!title || !location || !date) {
            return res.status(400).json({ message: "Thiếu các trường bắt buộc: title, location, date" });
        }
        const parsedDate = new Date(date);
        if (isNaN(parsedDate)) {
            return res.status(400).json({ message: "Ngày không hợp lệ" });
        }
        await event.update({ title, description, location, date: parsedDate, max_participants });
        res.status(200).json(event);
    } catch (error) {
        console.error("Error updating event:", error);
        res.status(500).json({ message: "Lỗi server khi cập nhật sự kiện", error: error.message });
    }
});

// DELETE: Xóa sự kiện
router.delete("/:id", async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) {
            return res.status(404).json({ message: "Không tìm thấy sự kiện" });
        }
        await event.destroy();
        res.status(200).json({ message: "Xóa thành công" });
    } catch (error) {
        console.error("Error deleting event:", error);
        res.status(500).json({ message: "Lỗi server khi xóa sự kiện", error: error.message });
    }
});

export default router;