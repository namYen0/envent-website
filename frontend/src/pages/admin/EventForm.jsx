import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const EventForm = ({ show, setShow, events, setEvents, selectedEvent, setSelectedEvent, errorMessage, setErrorMessage, fetchData, setShowEventList }) => {
    const [editingEvent, setEditingEvent] = React.useState(null);
    const [addingEvent, setAddingEvent] = React.useState(false);

    React.useEffect(() => {
        if (selectedEvent) {
            setEditingEvent(selectedEvent); // Set to edit mode with selected data
            setAddingEvent(false);
        } else if (show) {
            setAddingEvent(true); // Add mode
            setEditingEvent(null);
        }
    }, [show, selectedEvent]);

    const handleSaveEvent = async (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const isDuplicate = events.some(
            (event) => event.title.toLowerCase() === title.toLowerCase() && event.id !== (editingEvent?.id || -1)
        );
        if (isDuplicate) {
            setErrorMessage("Tiêu đề sự kiện đã tồn tại! Vui lòng chọn tiêu đề khác.");
            return;
        }

        try {
            const updatedEvent = {
                title,
                description: e.target.description.value || undefined,
                location: e.target.location.value,
                date: new Date(e.target.date.value).toISOString(),
                max_participants: e.target.max_participants.value || null,
            };
            if (editingEvent) {
                await axios.put(`http://localhost:5000/api/events/${editingEvent.id}`, updatedEvent);
                setEvents(events.map((event) => (event.id === editingEvent.id ? { ...event, ...updatedEvent } : event)));
                setNotification("Sửa thành công!"); // Thông báo sửa thành công
            } else {
                const response = await axios.post("http://localhost:5000/api/events", updatedEvent);
                setEvents([...events, response.data]);
                setNotification(`Thêm thành công "${title}"!`); // Thông báo thêm thành công
            }
            setErrorMessage(null);
            setShow(false);
            setSelectedEvent(null); // Clear selected after save
            setShowEventList(true); // Hiển thị lại danh sách Event
            fetchData();
        } catch (err) {
            setErrorMessage(err.response?.data?.message || "Cập nhật/thêm sự kiện thất bại!");
        }
    };

    const handleCancel = () => {
        setShow(false);
        setSelectedEvent(null); // Clear selected on cancel
        setEditingEvent(null);
        setAddingEvent(false);
        setShowEventList(true); // Hiển thị lại danh sách Event khi hủy
    };

    const setNotification = (message) => {
        setShowEventList(true); // Đảm bảo danh sách hiển thị trước khi set notification
        setTimeout(() => {
            setShowEventList(true); // Giữ danh sách hiển thị
        }, 0); // Force re-render
        // Gửi thông báo lên EventList qua callback nếu cần, nhưng hiện tại dùng state trong Home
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
                    className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50"
                >
                    <div className="bg-white w-full md:w-1/2 rounded-lg shadow-2xl p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {editingEvent ? "Sửa Event" : "Thêm Event"}
                            </h2>
                            <button
                                className="text-gray-500 hover:text-gray-700 text-2xl"
                                onClick={handleCancel}
                            >
                                &times;
                            </button>
                        </div>
                        {errorMessage && <p className="text-red-500 mb-4">{errorMessage}</p>}
                        <form onSubmit={handleSaveEvent} className="space-y-4">
                            <div>
                                <label className="block text-gray-700">Tiêu đề</label>
                                <input
                                    type="text"
                                    name="title"
                                    defaultValue={editingEvent?.title || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Mô tả</label>
                                <textarea
                                    name="description"
                                    defaultValue={editingEvent?.description || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Địa điểm</label>
                                <input
                                    type="text"
                                    name="location"
                                    defaultValue={editingEvent?.location || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Ngày</label>
                                <input
                                    type="date"
                                    name="date"
                                    defaultValue={editingEvent?.date.split('T')[0] || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-gray-700">Số người tối đa</label>
                                <input
                                    type="number"
                                    name="max_participants"
                                    defaultValue={editingEvent?.max_participants || ""}
                                    className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                                    onClick={handleCancel}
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

export default EventForm;