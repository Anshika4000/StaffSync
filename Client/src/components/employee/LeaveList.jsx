import React from "react";
import formatDate from "@/utils/formatDate";

const LeaveList = ({ leaves = [] }) => {

    const getStatusColor = (status) => {
        if (status === "Approved") {
            return "bg-green-200 text-green-900";
        }

        if (status === "Rejected") {
            return "bg-red-200 text-red-900";
        }

        return "bg-yellow-200 text-yellow-900";
    };

return (
    <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-lg">

        {/* Header */}
        <div className="mb-5">
            <h2 className="text-xl font-semibold text-white">
                My Leaves
            </h2>
            <p className="text-sm text-[#53627A] mt-1">
                View your leave applications and their status
            </p>
        </div>

        {!leaves || leaves.length === 0 ? (
            <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-8 text-center">
                <p className="text-[#AAB6C5] text-sm">
                    No leave applications yet.
                </p>
                <p className="text-[#53627A] text-xs mt-2">
                    Your submitted leave requests will appear here.
                </p>
            </div>
        ) : (
            <ul className="space-y-3">

                {leaves.map((leave) => (
                    <li
                        key={leave._id}
                        className="flex justify-between items-start gap-4 bg-[#0B110D]/60 p-4 rounded-xl border border-[#53627A]/20 hover:border-[#53627A]/50 transition-colors duration-200"
                    >

                        <div className="min-w-0">

                            <p className="font-medium text-white text-sm sm:text-base">
                                {formatDate(leave.startDate)} - {formatDate(leave.endDate)}
                            </p>

                            <p className="text-[#A3ADB5] text-sm mt-2 leading-relaxed">
                                {leave.reason || "No reason provided"}
                            </p>

                        </div>

                        <span
                            className={`text-xs font-medium px-3 py-1.5 rounded-lg shrink-0 ${getStatusColor(
                                leave.status
                            )}`}
                        >
                            {leave.status || "Pending"}
                        </span>

                    </li>
                ))}

            </ul>
        )}

    </div>
)};

export default LeaveList;
