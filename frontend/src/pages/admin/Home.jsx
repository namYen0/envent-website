import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

export default function Home() {
    const [showUserForm, setShowUserForm] = useState(false);
    const [showEventForm, setShowEventForm] = useState(false);
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [addingUser, setAddingUser] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [addingEvent, setAddingEvent] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    // Lấy dữ liệu từ backend
    useEffect(() => {
        // Lấy danh sách users
        axios
            .get("http://localhost:5000/api/auth/users")
            .then((res) => {
                setUsers(res.data);
                setErrorMessage(null);
            })
            .catch((err) => {
                console.error("Error fetching users:", err);
                setErrorMessage(err.response?.data?.message || "Lấy danh sách người dùng thất bại!");
            });

        // Lấy danh sách events
        axios
            .get("http://localhost:5000/api/events")
            .then((res) => {
                setEvents(res.data);
                setErrorMessage(null);
            })
            .catch((err) => {
                console.error("Error fetching events:", err);
                setErrorMessage(err.response?.data?.message || "Lấy danh sách sự kiện thất bại!");
            });
    }, []);

    // Xử lý xóa user
    const handleDeleteUser = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
            try {
                await axios.delete(`http://localhost:5000/api/users/${id}`);
                setUsers(users.filter((user) => user.id !== id));
                setErrorMessage(null);
            } catch (err) {
                console.error("Error deleting user:", err);
                setErrorMessage(err.response?.data?.message || "Xóa người dùng thất bại!");
            }
        }
    };

    // Xử lý xóa event
    const handleDeleteEvent = async (id) => {
        if (window.confirm("Bạn có chắc muốn xóa sự kiện này?")) {
            try {
                await axios.delete(`http://localhost:5000/api/events/${id}`);
                setEvents(events.filter((event) => event.id !== id));
                setErrorMessage(null);
            } catch (err) {
                console.error("Error deleting event:", err);
                setErrorMessage(err.response?.data?.message || "Xóa sự kiện thất bại!");
            }
        }
    };

    // Xử lý sửa user
    const handleEditUser = (user) => {
        setEditingUser(user);
        setErrorMessage(null);
    };

    // Xử lý thêm user
    const handleAddUser = () => {
        setAddingUser(true);
        setErrorMessage(null);
    };

    // Xử lý sửa event
    const handleEditEvent = (event) => {
        setEditingEvent(event);
        setErrorMessage(null);
    };

    // Xử lý thêm event
    const handleAddEvent = () => {
        setAddingEvent(true);
        setErrorMessage(null);
    };

    // Xử lý lưu user sau khi chỉnh sửa
    const handleSaveUser = async (e) => {
        e.preventDefault();
        try {
            const username = e.target.username.value;
            const isDuplicate = users.some(
                (user) => user.username.toLowerCase() === username.toLowerCase() && user.id !== editingUser.id
            );
            if (isDuplicate) {
                setErrorMessage("Username đã tồn tại! Vui lòng chọn username khác.");
                return;
            }

            const updatedUser = {
                username,
                password: e.target.password.value || undefined,
                role: e.target.role.value,
            };
            await axios.put(`http://localhost:5000/api/users/${editingUser.id}`, updatedUser);
            setUsers(
                users.map((user) =>
                    user.id === editingUser.id ? { ...user, ...updatedUser } : user
                )
            );
            setEditingUser(null);
            setErrorMessage(null);
        } catch (err) {
            console.error("Error updating user:", err);
            setErrorMessage(err.response?.data?.message || "Cập nhật người dùng thất bại!");
        }
    };

    // Xử lý thêm user mới
    const handleSaveNewUser = async (e) => {
        e.preventDefault();
        try {
            const username = e.target.username.value;
            const isDuplicate = users.some(
                (user) => user.username.toLowerCase() === username.toLowerCase()
            );
            if (isDuplicate) {
                setErrorMessage("Username đã tồn tại! Vui lòng chọn username khác.");
                return;
            }

            const newUser = {
                username,
                password: e.target.password.value,
                role: e.target.role.value,
            };
            const response = await axios.post("http://localhost:5000/api/auth/register", newUser);
            setUsers([...users, response.data]);
            setAddingUser(false);
            setErrorMessage(null);
        } catch (err) {
            console.error("Error adding user:", err);
            setErrorMessage(err.response?.data?.message || "Thêm người dùng thất bại!");
        }
    };

    // Xử lý lưu event sau khi chỉnh sửa
    const handleSaveEvent = async (e) => {
        e.preventDefault();
        try {
            const title = e.target.title.value;
            const isDuplicate = events.some(
                (event) =>
                    event.title.toLowerCase() === title.toLowerCase() &&
                    event.id !== editingEvent.id
            );
            if (isDuplicate) {
                setErrorMessage("Tiêu đề sự kiện đã tồn tại! Vui lòng chọn tiêu đề khác.");
                return;
            }

            const updatedEvent = {
                title,
                location: e.target.location.value,
                date: new Date(e.target.date.value).toISOString(),
            };
            await axios.put(`http://localhost:5000/api/events/${editingEvent.id}`, updatedEvent);
            setEvents(
                events.map((event) =>
                    event.id === editingEvent.id ? { ...event, ...updatedEvent } : event
                )
            );
            setEditingEvent(null);
            setErrorMessage(null);
        } catch (err) {
            console.error("Error updating event:", err);
            setErrorMessage(err.response?.data?.message || "Cập nhật sự kiện thất bại!");
        }
    };

    // Xử lý thêm event mới
    const handleSaveNewEvent = async (e) => {
        e.preventDefault();
        try {
            const title = e.target.title.value;
            const isDuplicate = events.some(
                (event) => event.title.toLowerCase() === title.toLowerCase()
            );
            if (isDuplicate) {
                setErrorMessage("Tiêu đề sự kiện đã tồn tại! Vui lòng chọn tiêu đề khác.");
                return;
            }

            const newEvent = {
                title,
                location: e.target.location.value,
                date: new Date(e.target.date.value).toISOString(),
            };
            const response = await axios.post("http://localhost:5000/api/events", newEvent);
            setEvents([...events, response.data]);
            setAddingEvent(false);
            setErrorMessage(null);
        } catch (err) {
            console.error("Error adding event:", err);
            setErrorMessage(err.response?.data?.message || "Thêm sự kiện thất bại!");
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
        <div className="container mx-auto px-4 py-8 pt-60">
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
                    {showUserForm && !editingUser && !addingUser && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 text-black flex justify-center items-center bg-black bg-opacity-50 z-50"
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
                                <div className="mb-4">
                                    <button
                                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                                        onClick={handleAddUser}
                                    >
                                        Thêm User
                                    </button>
                                </div>
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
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
                                                        className="border-b"
                                                    >
                                                        <td className="px-4 py-2">{user.id}</td>
                                                        <td className="px-4 py-2">{user.username}</td>
                                                        <td className="px-4 py-2">{user.role}</td>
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
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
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
                                        <label className="block text-gray-700">Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            placeholder="Nhập mật khẩu mới (để trống nếu không đổi)"
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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

                {/* Modal Thêm User */}
                <AnimatePresence>
                    {addingUser && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Thêm User</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setAddingUser(false)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
                                <form onSubmit={handleSaveNewUser} className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700">Username</label>
                                        <input
                                            type="text"
                                            name="username"
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Role</label>
                                        <select
                                            name="role"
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
                                            onClick={() => setAddingUser(false)}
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
                    {showEventForm && !editingEvent && !addingEvent && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 text-black flex justify-center items-center bg-black bg-opacity-50 z-50"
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
                                <div className="mb-4">
                                    <button
                                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                                        onClick={handleAddEvent}
                                    >
                                        Thêm Event
                                    </button>
                                </div>
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
                                {events.length > 0 ? (
                                    <div className="overflow-x-auto">
                                        <table className="w-full table-auto">
                                            <thead>
                                                <tr className="bg-gray-200">
                                                    <th className="px-4 py-2 text-left text-gray-700">ID</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Tiêu đề</th>
                                                    <th className="px-4 py-2 text-left text-gray-700">Địa điểm</th>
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
                                                        <td className="px-4 py-2">{event.location}</td>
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
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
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
                                        <label className="block text-gray-700">Địa điểm</label>
                                        <input
                                            type="text"
                                            name="location"
                                            defaultValue={editingEvent.location}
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

                {/* Modal Thêm Event */}
                <AnimatePresence>
                    {addingEvent && (
                        <motion.div
                            variants={modalVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                        >
                            <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-bold text-gray-800">Thêm Event</h2>
                                    <button
                                        className="text-gray-500 hover:text-gray-700 text-2xl"
                                        onClick={() => setAddingEvent(false)}
                                    >
                                        &times;
                                    </button>
                                </div>
                                {errorMessage && (
                                    <p className="text-red-500 mb-4">{errorMessage}</p>
                                )}
                                <form onSubmit={handleSaveNewEvent} className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700">Tiêu đề</label>
                                        <input
                                            type="text"
                                            name="title"
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Địa điểm</label>
                                        <input
                                            type="text"
                                            name="location"
                                            className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-700">Ngày</label>
                                        <input
                                            type="date"
                                            name="date"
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
                                            onClick={() => setAddingEvent(false)}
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