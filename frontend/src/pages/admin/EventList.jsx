import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import EventForm from "./EventForm.jsx";

const EventList = ({ events, setEvents, showEventList, setShowEventList, showEventForm, setShowEventForm, selectedEvent, setSelectedEvent, setIsEventListActive, setErrorMessage, fetchData, notification, setNotification }) => {
    const handleDeleteEvent = async (id) => {
        const event = events.find((e) => e.id === id);
        if (window.confirm(`Bạn có chắc chắn muốn xóa "${event.title}" không?`)) {
            try {
                await axios.delete(`http://localhost:5000/api/events/${id}`);
                setEvents(events.filter((event) => event.id !== id));
                setNotification(`Xóa thành công "${event.title}"!`);
                setErrorMessage(null);
                setTimeout(() => setNotification(null), 3000);
            } catch (err) {
                setErrorMessage(err.response?.data?.message || "Xóa sự kiện thất bại!");
            }
        }
    };

    const handleEditEvent = (event) => {
        setSelectedEvent(event);
        setShowEventForm(true);
        setShowEventList(false);
        setIsEventListActive(true);
    };

    const rowVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    };

    console.log("EventList rendered with notification:", notification);

    return (
        <AnimatePresence>
            {showEventList && (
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
                            <h2 className="text-2xl font-bold text-gray-800">Quản lý Event</h2>
                            <button
                                className="text-gray-500 hover:text-gray-700 text-2xl"
                                onClick={() => setShowEventList(false)}
                            >
                                &times;
                            </button>
                        </div>
                        <div className="mb-4 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <button
                                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                                    onClick={() => {
                                        setSelectedEvent(null);
                                        setShowEventForm(true);
                                        setShowEventList(false);
                                        setIsEventListActive(true);
                                    }}
                                >
                                    Thêm Event
                                </button>
                                {notification && (
                                    <span className="text-green-500">
                                        {console.log("Notification displayed:", notification)}
                                        {notification}
                                    </span>
                                )}
                            </div>
                        </div>
                        {events.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full table-auto">
                                    <thead>
                                        <tr className="bg-gray-200">
                                            <th className="px-4 py-2 text-left text-gray-700">ID</th>
                                            <th className="px-4 py-2 text-left text-gray-700">Tiêu đề</th>
                                            <th className="px-4 py-2 text-left text-gray-700">Mô tả</th>
                                            <th className="px-4 py-2 text-left text-gray-700">Địa điểm</th>
                                            <th className="px-4 py-2 text-left text-gray-700">Ngày</th>
                                            <th className="px-4 py-2 text-left text-gray-700">Số người tối đa</th>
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
                                                className="border-b text-black"
                                            >
                                                <td className="px-4 py-2">{event.id}</td>
                                                <td className="px-4 py-2">{event.title}</td>
                                                <td className="px-4 py-2">{event.description || "Không có"}</td>
                                                <td className="px-4 py-2">{event.location}</td>
                                                <td className="px-4 py-2">{new Date(event.date).toLocaleDateString()}</td>
                                                <td className="px-4 py-2">{event.max_participants || "Không giới hạn"}</td>
                                                <td className="px-4 py-2 flex gap-2">
                                                    <button
                                                        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                                                        onClick={() => handleEditEvent(event)}
                                                    >
                                                        Sửa
                                                    </button>
                                                    <button
                                                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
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
            {showEventForm && (
                <EventForm
                    show={showEventForm}
                    setShow={setShowEventForm}
                    events={events}
                    setEvents={setEvents}
                    selectedEvent={selectedEvent}
                    setSelectedEvent={setSelectedEvent}
                    setErrorMessage={setErrorMessage}
                    fetchData={fetchData}
                    setShowEventList={setShowEventList}
                    setNotification={setNotification}
                />
            )}
        </AnimatePresence>
    );
};

export default EventList;