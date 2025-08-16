import express from "express";
import User from "../models/User.js";
import { login, register } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/users", async (req, res) => {
    try {
        const users = await User.findAll();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});
router.put("/users/:id", async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng" });
        await user.update(req.body);
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});
router.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng" });
        await user.destroy();
        res.json({ message: "Xóa thành công" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server", error });
    }
});

export default router;