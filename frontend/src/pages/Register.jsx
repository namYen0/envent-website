import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "@styles/Login.css";

export default function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!username || !password) {
            setError("Vui lòng nhập đầy đủ thông tin");
            return;
        }
        if (password !== confirmPassword) {
            setError("Mật khẩu nhập lại không khớp");
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();
            if (!res.ok) {
                setError(data.message || "Đăng ký thất bại");
                return;
            }

            setSuccess("Đăng ký thành công! Chuyển đến đăng nhập...");
            setTimeout(() => navigate("/"), 1500);
        } catch (err) {
            setError("Không thể kết nối server");
        }
    };

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handleRegister}>
                <h2>Đăng ký tài khoản</h2>
                {error && <p className="error">{error}</p>}
                {success && <p className="success">{success}</p>}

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
                <input
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button type="submit">Đăng ký</button>

                <p style={{ color: "black", marginTop: "10px" }}>
                    Đã có tài khoản?{" "}
                    <span
                        style={{ color: "blue", marginLeft: "20px", cursor: "pointer" }}
                        onClick={() => navigate("/")}
                    >
                        Đăng nhập
                    </span>
                </p>
            </form>
        </div>
    );
}
