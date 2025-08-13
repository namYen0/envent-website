import React, { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "@components/EventCard";

export default function Home() {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [participantsFilter, setParticipantsFilter] = useState("all");

    useEffect(() => {
        axios.get("http://localhost:5000/api/events")
            .then(res => {
                setEvents(res.data);
                setFilteredEvents(res.data);
            })
            .catch(err => console.error(err));
    }, []);

    const handleSearch = () => {
        let results = events.filter(event =>
            event.title.toLowerCase().includes(searchTerm.toLowerCase())
        );

        if (participantsFilter === "available") {
            results = results.filter(event => event.max_participants > 0);
        } else if (participantsFilter === "full") {
            results = results.filter(event => event.max_participants <= 0);
        }

        setFilteredEvents(results);
    };

    useEffect(() => {
        handleSearch();
    }, [searchTerm, participantsFilter, events]);

    return (
        <div className="container mx-auto px-4 py-8 pt-24"> {/* Thêm pt-24 để tránh bị header che */}
            {/* Thanh tìm kiếm và bộ lọc */}
            <div className="bg-white bg-opacity-90 mb-12 p-6 rounded-lg shadow-md">
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                    <input
                        type="text"
                        placeholder="Tìm kiếm sự kiện..."
                        className="border border-gray-300 p-3 rounded-lg flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <select
                        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={participantsFilter}
                        onChange={(e) => setParticipantsFilter(e.target.value)}
                    >
                        <option value="all">Tất cả sự kiện</option>
                        <option value="available">Còn chỗ</option>
                        <option value="full">Đã đầy</option>
                    </select>
                </div>
                <div className="flex justify-between items-center">
                    <p className="text-black">
                        Đang hiển thị {filteredEvents.length}/{events.length} sự kiện
                    </p>
                    <button
                        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                        onClick={handleSearch}
                    >
                        Tìm kiếm
                    </button>
                </div>
            </div>

            {/* Danh sách sự kiện */}
            {filteredEvents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredEvents.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 bg-white bg-opacity-90 rounded-lg">
                    <p className="text-xl text-gray-500">Không tìm thấy sự kiện phù hợp</p>
                    <button
                        className="mt-4 text-blue-500 hover:text-blue-700"
                        onClick={() => {
                            setSearchTerm("");
                            setParticipantsFilter("all");
                        }}
                    >
                        Xóa bộ lọc
                    </button>
                </div>
            )}
        </div>
    );
}