import React, { useEffect, useState } from "react";
import formatDate from "@/utils/formatDate";

import {
    getAnnouncements,
    getAllTrainings
} from "@/api/api";

const DashboardUpdates = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            setLoading(true);

            const [annRes, trainRes] = await Promise.all([
                getAnnouncements(),
                getAllTrainings()
            ]);

            const annData = Array.isArray(annRes)
                ? annRes
                : Array.isArray(annRes?.data)
                ? annRes.data
                : Array.isArray(annRes?.announcements)
                ? annRes.announcements
                : [];

            const trainData = Array.isArray(trainRes)
                ? trainRes
                : Array.isArray(trainRes?.data)
                ? trainRes.data
                : Array.isArray(trainRes?.trainings)
                ? trainRes.trainings
                : [];

            setAnnouncements(annData);
            setTrainings(trainData);

        } catch (err) {
            console.error(
                "Failed to load dashboard updates:",
                err.response?.data?.message || err.message
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-5 shadow-lg">
                <p className="text-slate-400 text-sm">
                    Loading updates...
                </p>
            </div>
        );
    }

    return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Announcements */}
        <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-lg">

            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-lg font-semibold text-white">
                        Announcements
                    </h2>
                    <p className="text-xs text-[#53627A] mt-1">
                        Latest updates and notices
                    </p>
                </div>

                <span className="text-xs bg-[#53627A]/20 text-[#AAB6C5] px-3 py-1.5 rounded-lg">
                    {announcements.length} Updates
                </span>
            </div>

            {announcements.length === 0 ? (
                <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-6 text-center">
                    <p className="text-[#9AA5B2] text-sm">
                        No announcements available.
                    </p>
                </div>
            ) : (
                <ul className="space-y-3">
                    {announcements.map((item) => (
                        <li
                            key={item._id || item.id}
                            className="bg-[#0B110D]/60 border border-[#53627A]/20 hover:border-[#53627A]/50 rounded-xl p-4 transition-colors duration-200"
                        >
                            <div className="flex items-start justify-between gap-3">

                                <p className="font-medium text-white">
                                    {item.title || "Announcement"}
                                </p>

                                {(item.createdAt || item.date) && (
                                    <span className="text-xs text-[#8C98A6] shrink-0 pt-1">
                                        {formatDate(item.createdAt || item.date)}
                                    </span>
                                )}

                            </div>

                            {(item.description || item.message) && (
                                <p className="text-[#A3ADB5] text-sm mt-2 leading-relaxed">
                                    {item.description || item.message}
                                </p>
                            )}
                        </li>
                    ))}
                </ul>
            )}

        </div>


        {/* Allotted Trainings */}
        <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-lg">

            <div className="flex items-center justify-between mb-5">
                <div>
                    <h2 className="text-lg font-semibold text-white">
                        Allotted Trainings
                    </h2>
                    <p className="text-xs text-[#53627A] mt-1">
                        Your assigned learning programs
                    </p>
                </div>

                <span className="text-xs bg-[#73692A]/20 text-[#C7B96B] px-3 py-1.5 rounded-lg">
                    {trainings.length} Assigned
                </span>
            </div>

            {trainings.length === 0 ? (
                <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-6 text-center">
                    <p className="text-[#9AA5B2] text-sm">
                        No trainings allotted yet.
                    </p>
                </div>
            ) : (
                <ul className="space-y-3">

                    {trainings.map((training) => (
                        <li
                            key={training._id || training.id}
                            className="flex justify-between items-start gap-3 bg-[#0B110D]/60 border border-[#53627A]/20 hover:border-[#53627A]/50 rounded-xl p-4 transition-colors duration-200"
                        >
                            <div className="min-w-0">

                                <p className="font-medium text-white">
                                    {training.title || training.name || "Training"}
                                </p>

                                {training.description && (
                                    <p className="text-[#A3ADB5] text-sm mt-2 leading-relaxed">
                                        {training.description}
                                    </p>
                                )}

                                {training.trainer && (
                                    <p className="text-[#9AA5B2] text-sm mt-2">
                                        <span className="text-[#C7B96B]">Trainer:</span>{" "}
                                        {training.trainer}
                                    </p>
                                )}

                                {(training.startDate || training.dueDate || training.date) && (
                                    <p className="text-xs text-[#8C98A6] mt-2">
                                        Date : {training.startDate && training.endDate
                                            ? `${formatDate(training.startDate)} - ${formatDate(training.endDate)}`
                                            : formatDate(
                                                training.dueDate ||
                                                training.startDate ||
                                                training.date
                                            )}
                                    </p>
                                )}
                            </div>

                            {training.status && (
                                <span
                                    className={`text-xs font-medium px-2.5 py-1.5 rounded-lg shrink-0 ${
                                        training.status === "Completed"
                                            ? "bg-[#53627A]/30 text-[#B8C8D9]"
                                            : training.status === "In Progress"
                                            ? "bg-[#73692A]/25 text-[#D5C779]"
                                            : "bg-[#53627A]/20 text-[#AAB6C5]"
                                    }`}
                                >
                                    {training.status}
                                </span>
                            )}

                        </li>
                    ))}

                </ul>
            )}

        </div>

    </div>
);
};

export default DashboardUpdates;
