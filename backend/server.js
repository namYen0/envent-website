import express from "express";
import cors from "cors";
import sequelize from "./config/db.js";
import eventRoutes from "./routes/eventRoutes.js";
import authRoutes from "./routes/auth.js";

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/events", eventRoutes);
app.use("/api/auth", authRoutes);

sequelize.sync({ force: false, alter: true })
    .then(() => {
        console.log("Database synced");
    })
    .catch((err) => {
        console.error("Error syncing database:", err);
    });

// Kết nối DB & khởi động server
sequelize.authenticate()
    .then(() => console.log("✅ Kết nối MySQL thành công"))
    .catch((err) => {
        console.error("❌ Lỗi kết nối MySQL:", err);
        process.exit(1); // Thoát nếu kết nối thất bại
    });

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server chạy tại http://localhost:${PORT}`));