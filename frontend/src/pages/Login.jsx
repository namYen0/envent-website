import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "@styles/Login.css";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(""); // thêm state success
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Đăng nhập thất bại");
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            localStorage.setItem("username", data.username);

            setSuccess("Đăng nhập thành công! Đợi tí...");

            setTimeout(() => {
                if (data.role === "admin") {
                    navigate("/a/home");
                } else {
                    navigate("/u/home");
                }
            }, 1500);

        } catch (err) {
            setError("Không thể kết nối server");
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleLogin}>
                <h2>Đăng nhập hệ thống</h2>
                {error && <p className="error">{error}</p>}
                {success && <p className="success">{success}</p>} {/* hiển thị thông báo */}

                <input
                    type="text"
                    placeholder="Tên đăng nhập"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit">Đăng nhập</button>
                <p style={{ color: "black", marginTop: "10px" }}>
                    Bạn mới à?{" "}
                    <span
                        style={{ color: "blue", marginLeft: "10px", cursor: "pointer" }}
                        onClick={() => navigate("/register")}
                    >
                        Đăng ký
                    </span>
                </p>
            </form>
        </div>
    );
}
