import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function Home() {
    const [showUserForm, setShowUserForm] = useState(false);
    const [showEventForm, setShowEventForm] = useState(false);
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [editingEvent, setEditingEvent] = useState(null);

    // Lấy dữ liệu từ backend
    useEffect(() => {
        // Lấy danh sách users
        axios
            .get("http://localhost:5000/api/users")
            .then((res) => setUsers(res.data))
            .catch((err) => console.error("Error fetching users:", err));

        // Lấy danh sách events
        axios
            .get("http://localhost:5000/api/events")
            .then((res) => setEvents(res.data))
            .catch((err) => console.error("Error fetching events:", err));
    }, []);

    // Xử lý xóa user
    const handleDeleteUser = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
            try {
                await axios.delete(`http://localhost:5000/api/users/${id}`);
                setUsers(users.filter((user) => user.id !== id));
            } catch (err) {
                console.error("Error deleting user:", err);
                alert("Xóa người dùng thất bại!");
            }
        }
    };

    // Xử lý xóa event
    const handleDeleteEvent = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa sự kiện này?")) {
            try {
                await axios.delete(`http://localhost:5000/api/events/${id}`);
                setEvents(events.filter((event) => event.id !== id));
            } catch (err) {
                console.error("Error deleting event:", err);
                alert("Xóa sự kiện thất bại!");
            }
        }
    };

    // Xử lý sửa user
    const handleEditUser = (user) => {
        setEditingUser(user);
    };

    // Xử lý sửa event
    const handleEditEvent = (event) => {
        setEditingEvent(event);
    };

    // Xử lý lưu user sau khi chỉnh sửa
    const handleSaveUser = async (e) => {
        e.preventDefault();
        try {
            const updatedUser = {
                username: e.target.username.value,
                role: e.target.role.value,
            };
            await axios.put(`http://localhost:5000/api/users/${editingUser.id}`, updatedUser);
            setUsers(
                users.map((user) =>
                    user.id === editingUser.id ? { ...user, ...updatedUser } : user
                )
            );
            setEditingUser(null);
        } catch (err) {
            console.error("Error updating user:", err);
            alert("Cập nhật người dùng thất bại!");
        }
    };

    // Xử lý lưu event sau khi chỉnh sửa
    const handleSaveEvent = async (e) => {
        e.preventDefault();
        try {
            const updatedEvent = {
                title: e.target.title.value,
                date: e.target.date.value,
            };
            await axios.put(`http://localhost:5000/api/events/${editingEvent.id}`, updatedEvent);
            setEvents(
                events.map((event) =>
                    event.id === editingEvent.id ? { ...event, ...updatedEvent } : event
                )
            );
            setEditingEvent(null);
        } catch (err) {
            console.error("Error updating event:", err);
            alert("Cập nhật sự kiện thất bại!");
        }
    };

    // Animation variants
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const modalVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
        exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2, ease: "easeIn" } },
    };

    const rowVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    return (
        <div className="container mx-auto px-4 py-8 pt-24">
            <div className="bg-white bg-opacity-90 p-6 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Bảng Điều Khiển Quản Trị
                </h1>

                {/* Danh sách mục quản lý */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                    >
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">Quản lý User</h2>
                        <button
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                            onClick={() => setShowUserForm(true)}
                        >
                            Xem
                        </button>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.2 }}
                        className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                    >
                        <h2 className="text-xl font-semibold mb-4 text-gray-700">Quản lý Event</h2>
                        <button
                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                            onClick={() => setShowEventForm(true)}
                        >
                            Xem
                        </button>
                    </motion.div>
                </div>

                {/* Modal Quản lý User */}
                <AnimatePresence>
                    {showUserForm && !editingUser && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-4/5 max-h-[80vh] rounded-lg shadow-2xl p-6 overflow-y-auto">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Quản lý User</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setShowUserForm(false)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                {users.length > 0 ? (
                                    <div className="overflow-x-auto">
                                        <table className="w-full table-auto">
                                            <thead>
                                                <tr className="bg-gray-200">
                                                    <th className="px-4 py-2 text-left text-gray-700">ID</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Username</th>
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
                                                        className="border-b"
                                                    >
                                                        <td className="px-4 py-2">{user.id}</td>
                                                        <td className="px-4 py-2">{user.username}</td>
                                                        <td className="px-4 py-2 flex gap-2">
                                                            <button
                                                                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition-colors"
                                                                onClick={() => handleEditUser(user)}
                                                            >
                                                                Sửa
                                                            </button>
                                                            <button
                                                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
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
                    )}
                </AnimatePresence>

                {/* Modal Sửa User */}
                <AnimatePresence>
                    {editingUser && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Sửa User</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setEditingUser(null)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                <form onSubmit={handleSaveUser} className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700">Username</label>
                                        <input
                                            type="text"
                                            name="username"
                                            defaultValue={editingUser.username}
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Role</label>
                                        <select
                                            name="role"
                                            defaultValue={editingUser.role}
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
                                        >
                                            Lưu
                                        </button>
                                        <button
                                            type="button"
                                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                                            onClick={() => setEditingUser(null)}
                                        >
                                            Hủy
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Modal Quản lý Event */}
                <AnimatePresence>
                    {showEventForm && !editingEvent && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-4/5 max-h-[80vh] rounded-lg shadow-2xl p-6 overflow-y-auto">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Quản lý Event</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setShowEventForm(false)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                {events.length > 0 ? (
                                    <div className="overflow-x-auto">
                                        <table className="w-full table-auto">
                                            <thead>
                                                <tr className="bg-gray-200">
                                                    <th className="px-4 py-2 text-left text-gray-700">ID</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Tiêu đề</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Ngày</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Chức năng</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {events.map((event, index) => (
                                                    <motion.tr
                                                        key={event.id}
                                                        variants={rowVariants}
                                                        initial="hidden"
                                                        animate="visible"
                                                        transition={{ delay: index * 0.1 }}
                                                        className="border-b"
                                                    >
                                                        <td className="px-4 py-2">{event.id}</td>
                                                        <td className="px-4 py-2">{event.title}</td>
                                                        <td className="px-4 py-2">{new Date(event.date).toLocaleDateString()}</td>
                                                        <td className="px-4 py-2 flex gap-2">
                                                            <button
                                                                className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition-colors"
                                                                onClick={() => handleEditEvent(event)}
                                                            >
                                                                Sửa
                                                            </button>
                                                            <button
                                                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors"
                                                                onClick={() => handleDeleteEvent(event.id)}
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
                                    <p className="text-center text-gray-500">Không có dữ liệu sự kiện</p>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Modal Sửa Event */}
                <AnimatePresence>
                    {editingEvent && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Sửa Event</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setEditingEvent(null)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                <form onSubmit={handleSaveEvent} className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700">Tiêu đề</label>
                                        <input
                                            type="text"
                                            name="title"
                                            defaultValue={editingEvent.title}
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Ngày</label>
                                        <input
                                            type="date"
                                            name="date"
                                            defaultValue={editingEvent.date.split('T')[0]}
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div className="flex gap-4">
                                        <button
                                            type="submit"
                                            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                                        >
                                            Lưu
                                        </button>
                                        <button
                                            type="button"
                                            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                                            onClick={() => setEditingEvent(null)}
                                        >
                                            Hủy
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}