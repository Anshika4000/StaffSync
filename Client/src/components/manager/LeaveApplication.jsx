import React, { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { getAllLeaves, updateLeaveStatus } from "@/api/api";

const LeaveApplications = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all leave applications
    const fetchLeaves = async () => {
        try {
            setError("");

            const res = await getAllLeaves();

            const data = Array.isArray(res)
                ? res
                : Array.isArray(res?.leaves)
                ? res.leaves
                : Array.isArray(res?.data)
                ? res.data
                : [];

            setLeaves(data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch leave applications"
            );

            console.error("Error fetching leaves:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    // Approve or reject leave
    const handleUpdateStatus = async (id, status) => {
        try {
            setUpdatingId(id);
            setError("");
            setSuccess("");

            await updateLeaveStatus(id, status);

            setSuccess(`Leave application ${status.toLowerCase()} successfully!`);

            await fetchLeaves();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update leave status"
            );

            console.error("Error updating leave:", err);
        } finally {
            setUpdatingId(null);
        }
    };

    // Status color
    const getStatusColor = (status) => {
        if (status === "Approved") return "text-green-400";
        if (status === "Rejected") return "text-red-400";

        return "text-yellow-400";
    };

return (
    <div className="space-y-6">

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

            <div>
                <h2 className="text-2xl font-bold text-white">
                    Leave Applications
                </h2>
                <p className="text-sm text-[#A5AAA1] mt-1">
                    Review and manage employee leave requests.
                </p>
            </div>

            <Button
                variant="outline"
                onClick={fetchLeaves}
                disabled={loading || updatingId !== null}
                className="bg-[#53627A] hover:bg-[#63738D] text-white border-none rounded-lg px-5"
            >
                Refresh
            </Button>

        </div>

        {/* Messages */}
        {error && (
            <p className="text-red-400 bg-red-950/30 border border-red-900/40 rounded-lg px-4 py-3 text-sm">
                {error}
            </p>
        )}

        {success && (
            <p className="text-green-400 bg-green-950/20 border border-green-900/40 rounded-lg px-4 py-3 text-sm">
                {success}
            </p>
        )}

        {/* Leave Applications */}
        {loading ? (
            <div className="text-center py-12 bg-[#0B110D]/60 rounded-xl border border-[#53627A]/20">
                <p className="text-[#A5AAA1] text-sm">
                    Loading leave requests...
                </p>
            </div>
        ) : leaves.length === 0 ? (
            <div className="text-center py-12 bg-[#0B110D]/60 rounded-xl border border-[#53627A]/20">
                <p className="text-[#A5AAA1] text-sm">
                    No leave requests found.
                </p>
            </div>
        ) : (

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                {leaves.map((leave) => {
                    const applicantName =
                        leave.user?.name ||
                        leave.employee?.name ||
                        "Unknown User";

                    return (
                        <Card
                            key={leave._id}
                            className="bg-[#162A2E] border border-[#53627A]/30 shadow-md rounded-xl overflow-hidden hover:border-[#53627A]/70 transition-colors"
                        >

                            <CardContent className="p-5 space-y-4 text-white">

                                {/* Applicant */}
                                <div className="flex justify-between items-start gap-2">

                                    <div>
                                        <p className="text-xs text-[#A5AAA1] mb-1">
                                            Applicant
                                        </p>

                                        <h3 className="text-lg font-semibold text-white">
                                            {applicantName}
                                        </h3>
                                    </div>

                                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(leave.status)}`}>
                                        {leave.status || "Pending"}
                                    </span>

                                </div>

                                <div className="h-px bg-[#53627A]/30" />

                                {/* Leave Details */}
                                <div className="space-y-3">

                                    <div className="flex justify-between gap-3">
                                        <span className="text-sm text-[#A5AAA1]">
                                            From
                                        </span>
                                        <span className="text-sm text-white text-right">
                                            {leave.startDate
                                                ? new Date(leave.startDate).toLocaleDateString()
                                                : "N/A"}
                                        </span>
                                    </div>

                                    <div className="flex justify-between gap-3">
                                        <span className="text-sm text-[#A5AAA1]">
                                            To
                                        </span>
                                        <span className="text-sm text-white text-right">
                                            {leave.endDate
                                                ? new Date(leave.endDate).toLocaleDateString()
                                                : "N/A"}
                                        </span>
                                    </div>

                                </div>

                                {/* Reason */}
                                <div className="bg-[#0B110D]/60 rounded-lg p-3">
                                    <p className="text-xs text-[#A5AAA1] mb-1">
                                        Reason
                                    </p>
                                    <p className="text-sm text-gray-200 leading-relaxed">
                                        {leave.reason || "N/A"}
                                    </p>
                                </div>

                                {/* Approved / Rejected By */}
                                {leave.approvedRole && (
                                    <div>
                                        <p className="text-xs text-[#A5AAA1]">
                                            Approved / Rejected By
                                        </p>
                                        <p className="text-sm text-[#B6A75B] font-medium mt-1">
                                            {leave.approvedRole}
                                        </p>
                                    </div>
                                )}

                                {/* Approve and Reject */}
                                {leave.status === "Pending" && (
                                    <div className="flex gap-3 pt-2">

                                        <Button
                                            className="flex-1 bg-[#53627A] hover:bg-[#63738D] text-white rounded-lg"
                                            disabled={updatingId !== null}
                                            onClick={() =>
                                                handleUpdateStatus(leave._id, "Approved")
                                            }
                                        >
                                            {updatingId === leave._id
                                                ? "Processing..."
                                                : "Approve"}
                                        </Button>

                                        <Button
                                            className="flex-1 bg-[#73692A] hover:bg-[#887C35] text-white rounded-lg"
                                            disabled={updatingId !== null}
                                            onClick={() =>
                                                handleUpdateStatus(leave._id, "Rejected")
                                            }
                                        >
                                            {updatingId === leave._id
                                                ? "Processing..."
                                                : "Reject"}
                                        </Button>

                                    </div>
                                )}

                            </CardContent>

                        </Card>
                    );
                })}

            </div>
        )}

    </div>
)
};

export default LeaveApplications;
