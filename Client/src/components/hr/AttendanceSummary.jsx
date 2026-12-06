
import React, { useEffect, useState } from "react";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { getAllAttendance } from "@/api/api";

const AttendanceSummary = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all attendance records
    const fetchAttendance = async () => {
        try {
            setError("");

            const res = await getAllAttendance();

            const data = Array.isArray(res)
                ? res
                : Array.isArray(res?.data)
                ? res.data
                : Array.isArray(res?.attendance)
                ? res.attendance
                : [];

            setAttendance(data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch attendance records"
            );
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttendance();
    }, []);

    // Refresh attendance
    const handleRefresh = async () => {
        setLoading(true);
        await fetchAttendance();
    };

    if (loading) {
        return <p className="p-6">Loading attendance records...</p>;
    }

    
return (
    <div className="min-h-full space-y-7 bg-[#0B110D] p-4 text-white md:p-7">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">

            <div>
                <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Attendance Summary
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                    Overview of all employees' attendance records.
                </p>
            </div>

            <Button
                onClick={handleRefresh}
                className="rounded-lg bg-[#53627A] px-5 text-white hover:bg-[#64758F]"
            >
                Refresh
            </Button>

        </div>

        {/* Error */}
        {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                {error}
            </p>
        )}

        {/* Attendance Table */}
        <Card className="overflow-hidden rounded-2xl border border-[#53627A]/30 bg-[#162A2E] text-white shadow-xl">

            <CardHeader className="border-b border-[#53627A]/25 px-5 py-5 md:px-6">

                <CardTitle className="text-lg font-semibold text-white">
                    Employee Attendance Records
                </CardTitle>

                <p className="text-sm text-gray-400">
                    Check-in, check-out and attendance status details.
                </p>

            </CardHeader>

            <CardContent className="p-4 md:p-6">

                {attendance.length === 0 ? (

                    /* Empty State */
                    <div className="py-14 text-center">

                        <div className="mb-4 inline-flex rounded-2xl bg-[#53627A]/15 p-4">
                            <span className="text-3xl">📅</span>
                        </div>

                        <h3 className="text-base font-semibold text-white">
                            No Attendance Records
                        </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            No employee attendance records are available.
                        </p>

                    </div>

                ) : (

                    /* Attendance Table */
                    <div className="w-full overflow-x-auto rounded-xl border border-[#53627A]/25">

                        <table className="w-full text-left text-sm">

                            <thead>
                                <tr className="border-b border-[#53627A]/30 bg-[#0B110D]">

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Employee
                                    </th>

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Email
                                    </th>

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Date
                                    </th>

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Check In
                                    </th>

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Check Out
                                    </th>

                                    <th className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                        Status
                                    </th>

                                </tr>
                            </thead>

                            <tbody>

                                {attendance.map((record) => (

                                    <tr
                                        key={record._id}
                                        className="border-b border-[#53627A]/20 transition-colors hover:bg-[#53627A]/10"
                                    >

                                        <td className="whitespace-nowrap px-4 py-4 font-medium text-white">
                                            {record.user?.name || "Unknown"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-400">
                                            {record.user?.email || "N/A"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-300">
                                            {record.date
                                                ? new Date(record.date).toLocaleDateString()
                                                : "N/A"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-300">
                                            {record.checkInTime || "Not checked in"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4 text-xs text-gray-300">
                                            {record.checkOutTime || "Not checked out"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-4">

                                            <span
                                                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
                                                    record.status === "Present"
                                                        ? "border-green-500/30 bg-green-500/10 text-green-400"
                                                        : record.status === "Absent"
                                                        ? "border-red-500/30 bg-red-500/10 text-red-400"
                                                        : "border-[#73692A]/40 bg-[#73692A]/15 text-[#D4C77B]"
                                                }`}
                                            >
                                                {record.status || "N/A"}
                                            </span>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </CardContent>

        </Card>

    </div>
)
};

export default AttendanceSummary;
