import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { applyLeave } from "@/api/api";

const LeaveApply = ({ onApplied }) => {
    const [formData, setFormData] = useState({
        startDate: "",
        endDate: "",
        reason: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.startDate || !formData.endDate || !formData.reason.trim()) {
            setError("All fields are required");
            return;
        }

        if (formData.endDate < formData.startDate) {
            setError("End date cannot be before start date");
            return;
        }

        try {
            setLoading(true);

            await applyLeave(formData);

            setFormData({
                startDate: "",
                endDate: "",
                reason: "",
            });

            setSuccess("Leave application submitted successfully!");

            if (onApplied) {
                onApplied();
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to submit leave application"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
    <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-6 shadow-lg">

        {/* Header */}
        <div className="mb-6">
            <h2 className="text-xl font-semibold text-white">
                Apply for Leave
            </h2>
            <p className="text-sm text-[#53627A] mt-1">
                Submit your leave request
            </p>
        </div>

        {/* Error Message */}
        {error && (
            <p className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg px-4 py-3 mb-4">
                {error}
            </p>
        )}

        {/* Success Message */}
        {success && (
            <p className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-lg px-4 py-3 mb-4">
                {success}
            </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

            {/* Date Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                    <label
                        htmlFor="startDate"
                        className="block text-sm font-medium text-[#AAB6C5] mb-2"
                    >
                        Start Date
                    </label>

                    <Input
                        id="startDate"
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="bg-[#0B110D]/80 border-[#53627A]/40 text-white focus-visible:ring-[#53627A] focus-visible:border-[#53627A] [color-scheme:dark]"
                        required
                    />
                </div>

                <div>
                    <label
                        htmlFor="endDate"
                        className="block text-sm font-medium text-[#AAB6C5] mb-2"
                    >
                        End Date
                    </label>

                    <Input
                        id="endDate"
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        min={formData.startDate}
                        className="bg-[#0B110D]/80 border-[#53627A]/40 text-white focus-visible:ring-[#53627A] focus-visible:border-[#53627A] [color-scheme:dark]"
                        required
                    />
                </div>

            </div>

            {/* Reason */}
            <div>
                <label
                    htmlFor="reason"
                    className="block text-sm font-medium text-[#AAB6C5] mb-2"
                >
                    Reason for Leave
                </label>

                <Textarea
                    id="reason"
                    name="reason"
                    placeholder="Enter reason for leave..."
                    value={formData.reason}
                    onChange={handleChange}
                    className="bg-[#0B110D]/80 border-[#53627A]/40 text-white placeholder:text-[#53627A] focus-visible:ring-[#53627A] focus-visible:border-[#53627A] min-h-[110px] resize-none"
                    required
                />
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={loading}
                className="w-full bg-[#53627A] hover:bg-[#64758D] text-white font-medium rounded-lg py-5 transition-colors duration-200"
            >
                {loading ? "Submitting..." : "Apply Leave"}
            </Button>

        </form>
    </div>
);
};

export default LeaveApply;
