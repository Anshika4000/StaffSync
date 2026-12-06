import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getMyAttendance, markAttendance } from "@/api/api";
import formatDate from "@/utils/formatDate";

const Attendance = () => {
    const [records, setRecords] = useState([]);
    const [todayRecord, setTodayRecord] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    // Fetch attendance records
    const fetchAttendance = async () => {
        try {
            setError("");

            const res = await getMyAttendance();

            const responseData = res?.data ?? res;

            const data = Array.isArray(responseData)
                ? responseData
                : Array.isArray(responseData?.attendance)
                ? responseData.attendance
                : Array.isArray(responseData?.data)
                ? responseData.data
                : [];

            setRecords(data);

            const today = new Date().toLocaleDateString("en-CA");

            const record = data.find(
                (rec) => rec.date?.split("T")[0] === today
            );

            setTodayRecord(record || null);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch attendance"
            );
            console.error(err);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    // Mark attendance
    const handleMarkAttendance = async (type) => {
        try {
            setLoading(true);
            setError("");

            await markAttendance(type);

            await fetchAttendance();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to mark attendance"
            );
        } finally {
            setLoading(false);
        }
    };

    // Render attendance button
    const renderButton = () => {
        if (fetching || loading) {
            return (
                <Button disabled className="rounded-xl">
                    Processing...
                </Button>
            );
        }

        if (!todayRecord) {
            return (
                <Button
                    onClick={() => handleMarkAttendance("checkin")}
                    className="rounded-xl"
                >
                    Check In
                </Button>
            );
        }

        if (!todayRecord.checkOutTime) {
            return (
                <Button
                    onClick={() => handleMarkAttendance("checkout")}
                    className="rounded-xl bg-yellow-500 text-slate-950 hover:bg-yellow-400"
                >
                    Check Out
                </Button>
            );
        }

        return (
            <Button disabled className="rounded-xl bg-green-600">
                Completed
            </Button>
        );
    };

    return (
    <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-lg">

        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <div>
                <h2 className="text-xl font-semibold text-white">
                    Attendance
                </h2>
                <p className="text-sm text-[#53627A] mt-1">
                    Track your daily attendance
                </p>
            </div>

            {renderButton()}
        </div>

        {/* Error Message */}
        {error && (
            <p className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
                {error}
            </p>
        )}

        {/* Attendance Records */}
        {fetching ? (
            <div className="bg-[#0B110D]/60 rounded-xl p-6 text-center">
                <p className="text-[#9AA5B2] text-sm">
                    Loading attendance...
                </p>
            </div>
        ) : records.length === 0 ? (
            <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-8 text-center">
                <p className="text-[#AAB6C5] text-sm">
                    No attendance records yet.
                </p>
                <p className="text-[#53627A] text-xs mt-2">
                    Your attendance history will appear here.
                </p>
            </div>
        ) : (
            <div className="bg-[#0B110D]/50 border border-[#53627A]/20 rounded-xl overflow-hidden">

                <div className="px-4 py-3 border-b border-[#53627A]/20 flex justify-between items-center">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#53627A]">
                        Attendance History
                    </p>
                    <span className="text-xs text-[#AAB6C5]">
                        {records.length} Records
                    </span>
                </div>

                <ul className="divide-y divide-[#53627A]/20">

                    {records.map((rec) => (
                        <li
                            key={rec._id}
                            className="flex items-center justify-between gap-4 px-4 py-4 hover:bg-[#162A2E]/60 transition-colors duration-200"
                        >
                            <div className="flex flex-col gap-1 min-w-0">

                                <span className="text-white font-medium text-sm">
                                    {formatDate(rec.date)}
                                </span>

                                <span className="text-xs text-[#8C98A6]">
                                    {rec.checkInTime && `In: ${rec.checkInTime}`}{" "}
                                    {rec.checkOutTime && `| Out: ${rec.checkOutTime}`}
                                </span>

                            </div>

                            <span
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg shrink-0 ${
                                    rec.status === "Present"
                                        ? "bg-[#53627A]/25 text-[#B8C8D9] border border-[#53627A]/40"
                                        : "bg-[#73692A]/20 text-[#C7B96B] border border-[#73692A]/40"
                                }`}
                            >
                                {rec.status}
                            </span>

                        </li>
                    ))}

                </ul>
            </div>
        )}

    </div>
);
};

export default Attendance;
