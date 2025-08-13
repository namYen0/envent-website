import '@styles/Card.css';
import React, { useState } from "react";

export default function EventCard({ event }) {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <div className="event-card-container w-full max-w-[280px] mx-auto">
                <div className="event-card">
                    <div className="card-content">
                        <h2 className="title-card">{event.title || "Tên sự kiện"}</h2>
                        <p className="participants">
                            {`Số lượng tham gia: ${event.max_participants || "Không có"}`}
                        </p>
                        <button
                            className="details-button"
                            onClick={() => setShowModal(true)}
                        >
                            Xem chi tiết
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal chi tiết sự kiện */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="event-detail-modal bg-white rounded-lg p-6 w-full max-w-md">
                        <div className="modal-header flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">{event.title}</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="modal-body space-y-4">
                            <div className="detail-row">
                                <span className="detail-label">ID sự kiện:</span>
                                <span className="detail-value">{event.id}</span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">Số lượng tham gia:</span>
                                <span className="detail-value">
                                    {event.max_participants > 1 ? event.max_participants : "Không có"}
                                </span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">Địa điểm:</span>
                                <span className="detail-value">{event.location}</span>
                            </div>

                            <div className="detail-row">
                                <span className="detail-label">Ngày diễn ra:</span>
                                <span className="detail-value">{event.date}</span>
                            </div>

                            <div className="detail-description mt-6">
                                <h3 className="text-lg font-semibold mb-2">Mô tả sự kiện</h3>
                                <p className="text-gray-700">{event.description}</p>
                            </div>
                        </div>

                        <div className="modal-footer mt-8 flex justify-end">
                            <button className="join-button bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
                                Tham gia ngay
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}