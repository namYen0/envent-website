import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const UserList = ({ users, setUsers, setShowUserList, setShowUserForm, setSelectedUser, setIsUserListActive, setErrorMessage, fetchData }) => {
    const [notification, setNotification] = useState(null); // State cho thông báo

    const handleDeleteUser = async (id) => {
        const user = users.find((u) => u.id === id);
        if (window.confirm(`Bạn có chắc chắn muốn xóa "${user.username}" không?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/auth/users/${id}`);
                setUsers(users.filter((user) => user.id !== id));
                setNotification(`Xóa thành công "${user.username}"!`); // Hiển thị thông báo thành công
                setErrorMessage(null);
                setTimeout(() => setNotification(null), 3000); // Tự động ẩn sau 3 giây
            } catch (err) {
                setErrorMessage(err.response?.data?.message || "Xóa người dùng thất bại!");
            }
        }
    };

    const handleEditUser = (user) => {
        setSelectedUser(user); // Set selected user for edit
        setShowUserForm(true); // Open form
        setShowUserList(false); // Close list
        setIsUserListActive(true); // Đánh dấu danh sách User đang active
    };

    const rowVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <AnimatePresence>
            <motion.div
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50"
                style={{ zIndex: 69 }}
            >
                <div className="bg-white w-full md:w-4/5 max-h-[80vh] rounded-lg shadow-2xl p-6 overflow-y-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Quản lý User</h2>
                        <button
                            className="text-gray-500 hover:text-gray-700 text-2xl"
                            onClick={() => setShowUserList(false)}
                        >
                            &times;
                        </button>
                    </div>
                    <div className="mb-4 flex justify-between items-center">
                        <button
                            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                            onClick={() => {
                                setSelectedUser(null); // Clear for add mode
                                setShowUserForm(true);
                                setShowUserList(false);
                                setIsUserListActive(true); // Đánh dấu danh sách User đang active
                            }}
                        >
                            Thêm User
                        </button>
                        {notification && (
                            <span className="text-green-500 ml-4">{notification}</span> // Hiển thị thông báo
                        )}
                    </div>
                    {users.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full table-auto">
                                <thead>
                                    <tr className="bg-gray-200">
                                        <th className="px-4 py-2 text-left text-gray-700">ID</th>
                                        <th className="px-4 py-2 text-left text-gray-700">Username</th>
                                        <th className="px-4 py-2 text-left text-gray-700">Role</th>
                                        <th className="px-4 py-2 text-left text-gray-700">Chức năng</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user, index) => (
                                        <motion.tr
                                            key={user.id}
                                            variants={rowVariants}
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ delay: index * 0.1 }}
                                            className="border-b text-black"
                                        >
                                            <td className="px-4 py-2">{user.id}</td>
                                            <td className="px-4 py-2">{user.username}</td>
                                            <td className="px-4 py-2">{user.role}</td>
                                            <td className="px-4 py-2 flex gap-2">
                                                <button
                                                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                                    onClick={() => handleEditUser(user)}
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                                    onClick={() => handleDeleteUser(user.id)}
                                                >
                                                    Xóa
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-center text-gray-500">Không có dữ liệu người dùng</p>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default UserList;