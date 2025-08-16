import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ where: { username } });

        if (!user) {
            return res.status(400).json({ message: "Sai tên đăng nhập hoặc mật khẩu" });
        }

        if (password !== user.password) {
            return res.status(400).json({ message: "Sai tên đăng nhập hoặc mật khẩu" });
        }

        const token = jwt.sign(
            { id: user.id, role: user.role },
            "secretkey",
            { expiresIn: "1d" }
        );

        res.json({ token, role: user.role, username: user.username });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi server" });
    }
};

export const register = async (req, res) => {
    const { username, password, role } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Vui lòng nhập đầy đủ thông tin" });
    }

    try {
        // Kiểm tra username đã tồn tại chưa
        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            return res.status(400).json({ message: "Tên đăng nhập đã tồn tại" });
        }

        // Tạo user mới (mặc định role là 'user' nếu không truyền)
        const newUser = await User.create({
            username,
            password, // chưa hash để phù hợp với login hiện tại
            role: role || "user"
        });

        res.json({ message: "Đăng ký thành công", user: newUser });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Lỗi server" });
    }
};
