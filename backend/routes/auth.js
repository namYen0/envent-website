import express from "express";
import { Op } from "sequelize";
import User from "../models/User.js";
import { login, register } from "../controllers/authController.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);

router.get("/users", async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ["password"] },
        });
        res.json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Lỗi server khi lấy danh sách người dùng", error: error.message });
    }
});

router.put("/users/:id", async (req, res) => {
    try {
        const { username, password, role } = req.body;
        if (!username || !role) {
            return res.status(400).json({ message: "Thiếu các trường bắt buộc: username, role" });
        }
        if (username.length > 50) {
            return res.status(400).json({ message: "Username không được dài quá 50 ký tự" });
        }
        if (!["admin", "user"].includes(role)) {
            return res.status(400).json({ message: "Role phải là 'admin' hoặc 'user'" });
        }
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Không tìm thấy người dùng" });
        }
        const existingUser = await User.findOne({ where: { username, id: { [Op.ne]: req.params.id } } });
        if (existingUser) {
            return res.status(400).json({ message: "Username đã tồn tại" });
        }
        const updatedData = { username, role };
        if (password) {
            updatedData.password = await bcrypt.hash(password, 10);
        }
        await user.update(updatedData);
        const { password: _, ...userWithoutPassword } = user.get({ plain: true });
        res.json(userWithoutPassword);
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ message: "Lỗi server khi cập nhật người dùng", error: error.message });
    }
});

router.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "Không tìm thấy người dùng" });
        }
        await user.destroy();
        res.json({ message: "Xóa thành công" });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ message: "Lỗi server khi xóa người dùng", error: error.message });
    }
});

export default router;