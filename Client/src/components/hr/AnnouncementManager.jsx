
import React, { useEffect, useState } from "react";

import {
    getAnnouncements,
    createAnnouncement
} from "@/api/api";

const AnnouncementsManager = () => {
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [targetAudience, setTargetAudience] = useState("All");

    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all announcements
    const fetchAnnouncements = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAnnouncements();

            setAnnouncements(
                Array.isArray(data)
                    ? data
                    : data.announcements || []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch announcements"
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch when component loads
    useEffect(() => {
        fetchAnnouncements();
    }, []);

    // Create announcement
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!title.trim() || !message.trim()) {
            setError("Please provide both title and message.");
            return;
        }

        try {
            setSubmitting(true);

            await createAnnouncement({
                title,
                message,
                targetAudience
            });

            setSuccess("Announcement created successfully!");

            setTitle("");
            setMessage("");
            setTargetAudience("All");

            await fetchAnnouncements();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to create announcement"
            );
        } finally {
            setSubmitting(false);
        }
    };





return (
    <div className="space-y-7 text-white">

        {/* Create Announcement */}
        <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-xl">

            <div className="mb-6">
                <h2 className="text-xl font-semibold text-white">
                    Announcements
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                    Share important updates with your team.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Title */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">
                        Announcement Title
                    </label>
                    <input
                        type="text"
                        placeholder="Enter announcement title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-[#0B110D] text-white placeholder-gray-500 border border-[#53627A]/40 rounded-xl px-4 py-3 outline-none transition-all focus:border-[#53627A] focus:ring-2 focus:ring-[#53627A]/20"
                        required
                    />
                </div>

                {/* Message */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">
                        Message
                    </label>
                    <textarea
                        placeholder="Write your announcement here..."
                        rows="4"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-[#0B110D] text-white placeholder-gray-500 border border-[#53627A]/40 rounded-xl px-4 py-3 outline-none resize-none transition-all focus:border-[#53627A] focus:ring-2 focus:ring-[#53627A]/20"
                        required
                    />
                </div>

                {/* Target Audience and Create Button */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">

                    <div className="flex items-center gap-3">
                        <label className="text-sm text-gray-400">
                            Audience
                        </label>

                        <select
                            value={targetAudience}
                            onChange={(e) => setTargetAudience(e.target.value)}
                            className="bg-[#0B110D] text-white border border-[#53627A]/40 rounded-xl px-4 py-2.5 outline-none focus:border-[#53627A] transition-all"
                        >
                            <option value="All">All</option>
                            <option value="HR">HR</option>
                            <option value="Managers">Managers</option>
                            <option value="Employees">Employees</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="bg-[#53627A] hover:bg-[#64758F] disabled:opacity-50 text-white font-medium px-6 py-2.5 rounded-xl transition-all shadow-md shadow-black/20"
                    >
                        {submitting ? "Creating..." : "Create Announcement"}
                    </button>

                </div>
            </form>

            {/* Success Message */}
            {success && (
                <p className="text-sm text-green-400 mt-4">
                    {success}
                </p>
            )}

            {/* Error Message */}
            {error && (
                <p className="text-sm text-red-400 mt-4">
                    {error}
                </p>
            )}

        </div>

        {/* Existing Announcements */}
        <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-xl">

            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                <div>
                    <h2 className="text-xl font-semibold text-white">
                        Published Announcements
                    </h2>
                    <p className="text-sm text-gray-400 mt-1">
                        View all previously shared updates.
                    </p>
                </div>

                <button
                    onClick={fetchAnnouncements}
                    disabled={loading}
                    className="text-sm text-[#AAB8CC] hover:text-white border border-[#53627A]/40 hover:bg-[#53627A]/20 px-4 py-2 rounded-lg transition-all disabled:opacity-50"
                >
                    {loading ? "Refreshing..." : "↻ Refresh"}
                </button>

            </div>

            {loading ? (
                <p className="text-gray-400 py-5 text-center">
                    Loading announcements...
                </p>
            ) : announcements.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-[#53627A]/30 rounded-xl">
                    <p className="text-gray-400">
                        No announcements available.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">

                    {announcements.map((announcement) => (
                        <div
                            key={announcement._id}
                            className="bg-[#0B110D]/70 border border-[#53627A]/25 hover:border-[#53627A]/60 rounded-xl p-5 transition-all"
                        >
                            <div className="flex flex-wrap justify-between items-start gap-3 mb-3">

                                <h3 className="text-white font-semibold text-base">
                                    {announcement.title}
                                </h3>

                                <span className="text-xs bg-[#73692A]/20 text-[#C9BB70] border border-[#73692A]/40 px-3 py-1 rounded-full">
                                    {announcement.targetAudience || "All"}
                                </span>

                            </div>

                            <p className="text-gray-300 text-sm leading-7 whitespace-pre-wrap">
                                {announcement.message}
                            </p>

                            <div className="flex justify-between flex-wrap gap-3 mt-5 pt-4 border-t border-[#53627A]/20 text-xs text-gray-400">

                                <span>
                                    By: {announcement.author?.name || "HR"}
                                </span>

                                <span>
                                    {announcement.createdAt
                                        ? new Date(announcement.createdAt).toLocaleDateString()
                                        : ""}
                                </span>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>

    </div>
);


};

export default AnnouncementsManager;
