import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const UserForm = ({ show, setShow, users, setUsers, selectedUser, setSelectedUser, setErrorMessage, fetchData, setShowUserList, setNotification }) => {
    const [editingUser, setEditingUser] = React.useState(null);
    const [addingUser, setAddingUser] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [localError, setLocalError] = React.useState(null);

    React.useEffect(() => {
        if (selectedUser) {
            setEditingUser(selectedUser);
            setAddingUser(false);
        } else if (show) {
            setAddingUser(true);
            setEditingUser(null);
        }
    }, [show, selectedUser]);

    const handleSaveUser = async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const isDuplicate = users.some(
            (user) => user.username.toLowerCase() === username.toLowerCase() && user.id !== (editingUser?.id || -1)
        );
        if (isDuplicate) {
            setLocalError("Username đã tồn tại! Vui lòng chọn username khác.");
            return;
        }

        setLoading(true);
        setLocalError(null);

        try {
            const updatedUser = {
                username,
                password: e.target.password.value || undefined,
                role: e.target.role.value,
            };

            let response;
            if (editingUser) {
                response = await axios.put(`http://localhost:5000/api/auth/users/${editingUser.id}`, updatedUser);
                console.log("PUT response:", response.status, response.data);
                if (response.status === 200 || response.status === 201) {
                    setUsers(users.map((user) => (user.id === editingUser.id ? { ...user, ...updatedUser } : user)));
                    setNotification(`Sửa thành công "${username}"!`);
                } else {
                    throw new Error(`Mã trạng thái không mong đợi: ${response.status}`);
                }
            } else {
                response = await axios.post("http://localhost:5000/api/auth/register", updatedUser);
                console.log("POST response:", response.status, response.data);
                if (response.status === 200 || response.status === 201) {
                    setUsers([...users, response.data]);
                    setNotification(`Thêm thành công "${username}"!`);
                } else {
                    throw new Error(`Mã trạng thái không mong đợi: ${response.status}`);
                }
            }

            setShow(false);
            setSelectedUser(null);
            setShowUserList(true);
            setTimeout(() => setNotification(null), 3000);
            try {
                await fetchData();
            } catch (err) {
                console.error("fetchData error after save:", err.response?.status, err.response?.data);
                setErrorMessage(err.response?.data?.message || "Lỗi khi làm mới danh sách người dùng!");
            }
        } catch (err) {
            console.error("Lỗi API:", err.response?.status, err.response?.data, err.message);
            setLocalError(err.response?.data?.message || "Cập nhật/thêm người dùng thất bại!");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setShow(false);
        setSelectedUser(null);
        setEditingUser(null);
        setAddingUser(false);
        setShowUserList(true);
        setLocalError(null);
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
        exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2, ease: "easeIn" } },
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    variants={modalVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50"
                    style={{ zIndex: 70 }}
                >
                    <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {editingUser ? "Sửa User" : "Thêm User"}
                            </h2>
                            <button
                                className="text-gray-500 hover:text-gray-700 text-2xl"
                                onClick={handleCancel}
                            >
                                &times;
                            </button>
                        </div>
                        {localError && <p className="text-red-500 mb-4">{localError}</p>}
                        <form onSubmit={handleSaveUser} className="space-y-4">
                            <div>
                                <label className="block text-gray-700">Username</label>
                                <input
                                    type="text"
                                    name="username"
                                    defaultValue={editingUser?.username || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    placeholder={editingUser ? "Nhập mật khẩu mới (để trống nếu không đổi)" : "Nhập mật khẩu"}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required={!editingUser}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Role</label>
                                <select
                                    name="role"
                                    defaultValue={editingUser?.role || "user"}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                >
                                    <option value="admin">Admin</option>
                                    <option value="user">User</option>
                                </select>
                            </div>
                            <div className="flex gap-4">
                                <button
                                    type="submit"
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                                    disabled={loading}
                                >
                                    {loading ? "Đang lưu..." : "Lưu"}
                                </button>
                                <button
                                    type="button"
                                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                                    onClick={handleCancel}
                                    disabled={loading}
                                >
                                    Hủy
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default UserForm;