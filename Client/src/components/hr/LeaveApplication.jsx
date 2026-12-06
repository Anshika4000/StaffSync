import React, { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  CheckCircle,
  XCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://localhost:4000/api/leaves";

const getLeaves = async () => {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch leave applications");
  }

  return await response.json();
};

const LeaveApplications = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");

  // Fetch leave applications
  const fetchLeaves = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getLeaves();

      setLeaves(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadLeaves = async () => {
      try {
        const data = await getLeaves();

        if (!ignore) {
          setLeaves(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadLeaves();

    return () => {
      ignore = true;
    };
  }, []);

  // Approve or reject leave
  const updateLeaveStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      setError("");

      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update leave status"
        );
      }

      // Update the table without reloading the entire page
      setLeaves((prevLeaves) =>
        prevLeaves.map((leave) =>
          leave._id === id
            ? { ...leave, status }
            : leave
        )
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Format dates
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  // Status badge
  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return (
          <Badge className="border border-green-500/20 bg-green-500/10 text-green-400 hover:bg-green-500/10">
            Approved
          </Badge>
        );

      case "rejected":
        return (
          <Badge className="border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/10">
            Rejected
          </Badge>
        );

      default:
        return (
          <Badge className="border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/10">
            Pending
          </Badge>
        );
    }
  };


return (
    <div className="min-h-full bg-[#0B110D] p-4 text-white md:p-7">

        <div className="mx-auto max-w-7xl">

            {/* Page Heading */}
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                <div>
                   <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                        Leave Applications
                    </h1>

                    <p className="mt-2 text-sm text-gray-400">
                        Review and manage employee leave requests.
                    </p>
                </div>

                <Button
                    onClick={fetchLeaves}
                    disabled={loading}
                    variant="outline"
                    size="sm"
                    className="rounded-lg border-[#53627A]/50 bg-[#162A2E] px-4 text-gray-200 hover:bg-[#53627A]/30 hover:text-white"
                >
                    <RefreshCw
                        className={`mr-2 h-4 w-4 ${
                            loading ? "animate-spin" : ""
                        }`}
                    />
                    Refresh
                </Button>

            </div>

            {/* Leave Applications Card */}
            <Card className="overflow-hidden rounded-2xl border border-[#53627A]/30 bg-[#162A2E] text-white shadow-xl">

                <CardHeader className="border-b border-[#53627A]/25 px-5 py-5 md:px-6">

                    <CardTitle className="text-lg font-semibold text-white">
                        All Leave Applications
                    </CardTitle>

                    <p className="text-sm text-gray-400">
                        Employee leave requests and their current status
                    </p>

                </CardHeader>

                <CardContent className="p-4 md:p-6">

                    {/* Error Message */}
                    {error && (
                        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (

                        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                            <Loader2 className="mb-3 h-8 w-8 animate-spin text-[#8D9BB0]" />
                            <p className="text-sm">
                                Loading leave applications...
                            </p>
                        </div>

                    ) : leaves.length === 0 ? (

                        /* Empty State */
                        <div className="py-16 text-center">

                            <div className="mb-4 inline-flex rounded-2xl bg-[#53627A]/15 p-4">
                                <span className="text-3xl">📋</span>
                            </div>

                            <h3 className="text-base font-semibold text-white">
                                No Leave Applications
                            </h3>

                            <p className="mt-2 text-sm text-gray-400">
                                There are currently no leave requests.
                            </p>

                        </div>

                    ) : (

                        /* Leave Table */
                        <div className="w-full overflow-x-auto rounded-xl border border-[#53627A]/25">

                            <Table>

                                <TableHeader>
                                    <TableRow className="border-b border-[#53627A]/30 bg-[#0B110D] hover:bg-[#0B110D]">

                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Employee
                                        </TableHead>

                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Email
                                        </TableHead>

                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Start Date
                                        </TableHead>

                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            End Date
                                        </TableHead>

                                        <TableHead className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Reason
                                        </TableHead>

                                        <TableHead className="px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Status
                                        </TableHead>

                                        <TableHead className="px-4 py-4 text-center text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">
                                            Actions
                                        </TableHead>

                                    </TableRow>
                                </TableHeader>

                                <TableBody>

                                    {leaves.map((leave) => (

                                        <TableRow
                                            key={leave._id}
                                            className="border-b border-[#53627A]/20 transition-colors hover:bg-[#53627A]/10"
                                        >

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-sm font-medium text-white">
                                                {leave.user?.name || "Unknown"}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-400">
                                                {leave.user?.email || "N/A"}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-300">
                                                {formatDate(leave.startDate)}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-300">
                                                {formatDate(leave.endDate)}
                                            </TableCell>

                                            <TableCell className="max-w-[180px] px-4 py-4 text-xs text-gray-400">
                                                <p
                                                    className="truncate"
                                                    title={leave.reason}
                                                >
                                                    {leave.reason || "N/A"}
                                                </p>
                                            </TableCell>

                                            <TableCell className="px-4 py-4">
                                                {getStatusBadge(leave.status)}
                                            </TableCell>

                                            <TableCell className="px-4 py-4">

                                                <div className="flex items-center justify-center gap-2">

                                                    {/* Approve */}
                                                    <Button
                                                        size="sm"
                                                        disabled={updatingId === leave._id}
                                                        onClick={() =>
                                                            updateLeaveStatus(
                                                                leave._id,
                                                                "Approved"
                                                            )
                                                        }
                                                        className="h-8 rounded-lg bg-[#53627A] px-3 text-xs text-white hover:bg-[#64758F] disabled:opacity-50"
                                                    >
                                                        {updatingId === leave._id ? (
                                                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                        ) : (
                                                            <CheckCircle className="mr-1 h-3.5 w-3.5" />
                                                        )}
                                                        Approve
                                                    </Button>

                                                    {/* Reject */}
                                                    <Button
                                                        size="sm"
                                                        variant="destructive"
                                                        disabled={updatingId === leave._id}
                                                        onClick={() =>
                                                            updateLeaveStatus(
                                                                leave._id,
                                                                "Rejected"
                                                            )
                                                        }
                                                        className="h-8 rounded-lg px-3 text-xs"
                                                    >
                                                        <XCircle className="mr-1 h-3.5 w-3.5" />
                                                        Reject
                                                    </Button>

                                                </div>

                                            </TableCell>

                                        </TableRow>

                                    ))}

                                </TableBody>

                            </Table>

                        </div>
                    )}

                </CardContent>

            </Card>

        </div>
    </div>
)
};

export default LeaveApplications;
