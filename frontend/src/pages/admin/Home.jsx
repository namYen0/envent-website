import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import UserList from "./UserList.jsx";
import UserForm from "./UserForm.jsx";
import EventList from "./EventList.jsx";
import EventForm from "./EventForm.jsx";

export default function Home() {
    const [showUserList, setShowUserList] = useState(false); // Chỉ hiển thị danh sách
    const [showUserForm, setShowUserForm] = useState(false); // Hiển thị form thêm/sửa
    const [showEventList, setShowEventList] = useState(false); // Chỉ hiển thị danh sách
    const [showEventForm, setShowEventForm] = useState(false); // Hiển thị form thêm/sửa
    const [selectedUser, setSelectedUser] = useState(null); // Người dùng được chọn để sửa
    const [selectedEvent, setSelectedEvent] = useState(null); // Sự kiện được chọn để sửa
    const [users, setUsers] = useState([]);
    const [events, setEvents] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [usersRes, eventsRes] = await Promise.all([
                axios.get("http://localhost:5000/api/auth/users"),
                axios.get("http://localhost:5000/api/events"),
            ]);
            setUsers(usersRes.data);
            setEvents(eventsRes.data);
            setErrorMessage(null);
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "Lỗi khi tải dữ liệu!");
        } finally {
            setLoading(false);
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <div className="container mx-auto px-4 py-8 pt-60 relative">
            <div className="bg-white bg-opacity-90 p-6 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
                    Bảng Điều Khiển Quản Trị
                </h1>

                {loading ? (
                    <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
                ) : errorMessage ? (
                    <p className="text-red-500 text-center">{errorMessage}</p>
                ) : (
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
                                onClick={() => {
                                    setShowUserList(true); // Hiển thị danh sách
                                    setShowUserForm(false); // Đóng form
                                }}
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
                                onClick={() => {
                                    setShowEventList(true); // Hiển thị danh sách
                                    setShowEventForm(false); // Đóng form
                                }}
                            >
                                Xem
                            </button>
                        </motion.div>
                    </div>
                )}

                {showUserList && (
                    <UserList
                        users={users}
                        setUsers={setUsers}
                        setShowUserList={setShowUserList}
                        setShowUserForm={setShowUserForm}
                        setSelectedUser={setSelectedUser}
                        setIsUserListActive={setShowUserList} // Truyền hàm để kích hoạt lại danh sách
                        setErrorMessage={setErrorMessage}
                        fetchData={fetchData}
                    />
                )}
                {showEventList && (
                    <EventList
                        events={events}
                        setEvents={setEvents}
                        setShowEventList={setShowEventList}
                        setShowEventForm={setShowEventForm}
                        setSelectedEvent={setSelectedEvent}
                        setIsEventListActive={setShowEventList} // Truyền hàm để kích hoạt lại danh sách
                        setErrorMessage={setErrorMessage}
                        fetchData={fetchData}
                    />
                )}
                {showUserForm && (
                    <UserForm
                        show={showUserForm}
                        setShow={setShowUserForm}
                        users={users}
                        setUsers={setUsers}
                        selectedUser={selectedUser}
                        setSelectedUser={setSelectedUser}
                        errorMessage={errorMessage}
                        setErrorMessage={setErrorMessage}
                        fetchData={fetchData}
                        setShowUserList={setShowUserList} // Truyền để khôi phục danh sách User
                    />
                )}
                {showEventForm && (
                    <EventForm
                        show={showEventForm}
                        setShow={setShowEventForm}
                        events={events}
                        setEvents={setEvents}
                        selectedEvent={selectedEvent}
                        setSelectedEvent={setSelectedEvent}
                        errorMessage={errorMessage}
                        setErrorMessage={setErrorMessage}
                        fetchData={fetchData}
                        setShowEventList={setShowEventList} // Truyền để khôi phục danh sách Event
                    />
                )}
            </div>
        </div>
    );
}