import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
    getAllTrainings,
    createTraining,
    updateTraining,
    deleteTraining,
} from "@/api/api";

const EMPTY_FORM = {
    title: "",
    description: "",
    date: "",
    trainer: "",
    assignedTo: "",
};

const TrainingManagement = () => {
    const [trainings, setTrainings] = useState([]);
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all trainings
    const fetchTrainings = async () => {
        try {
            setError("");

            const res = await getAllTrainings();

            const data = Array.isArray(res)
                ? res
                : Array.isArray(res?.trainings)
                ? res.trainings
                : Array.isArray(res?.data)
                ? res.data
                : [];

            setTrainings(data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch trainings"
            );

            console.error("Error fetching trainings:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrainings();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Reset form
    const handleCancelEdit = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setError("");
        setSuccess("");
    };

    // Create or update training
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                ...form,
                assignedTo: form.assignedTo.trim()
                    ? [form.assignedTo.trim()]
                    : [],
            };

            if (editingId) {
                await updateTraining(editingId, payload);
                setSuccess("Training updated successfully!");
            } else {
                await createTraining(payload);
                setSuccess("Training created successfully!");
            }

            setForm(EMPTY_FORM);
            setEditingId(null);

            await fetchTrainings();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save training"
            );

            console.error("Error saving training:", err);
        } finally {
            setSaving(false);
        }
    };

    // Edit training
    const handleEdit = (training) => {
        const assignedUsers = Array.isArray(training.assignedTo)
            ? training.assignedTo
            : training.assignedTo
            ? [training.assignedTo]
            : [];

        setEditingId(training._id);

        setForm({
            title: training.title || "",
            description: training.description || "",
            date: training.date
                ? training.date.split("T")[0]
                : "",
            trainer: training.trainer || "",
            assignedTo: assignedUsers
                .map((user) =>
                    typeof user === "object" ? user._id : user
                )
                .filter(Boolean)
                .join(", "),
        });

        setError("");
        setSuccess("");
    };

    // Delete training
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this training?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);
            setError("");
            setSuccess("");

            await deleteTraining(id);

            if (editingId === id) {
                setEditingId(null);
                setForm(EMPTY_FORM);
            }

            setSuccess("Training deleted successfully!");

            await fetchTrainings();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete training"
            );

            console.error("Error deleting training:", err);
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="space-y-6">

            {/* Training Form */}
            <div className="bg-[#162A2E] border border-[#53627A]/40 rounded-xl p-5 space-y-4">

                <h2 className="text-xl font-semibold text-white">
                    {editingId ? "Edit Training" : "Create Training"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <Input
                        name="title"
                        placeholder="Training Title"
                        value={form.title}
                        onChange={handleChange}
                        required
                        className="bg-[#0B110D] border-[#53627A]/50 text-white placeholder:text-[#A5AAA1]"
                    />

                    <Textarea
                        name="description"
                        placeholder="Training Description"
                        value={form.description}
                        onChange={handleChange}
                        required
                        className="bg-[#0B110D] border-[#53627A]/50 text-white placeholder:text-[#A5AAA1]"
                    />

                    <Input
                        type="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        required
                        className="bg-[#0B110D] border-[#53627A]/50 text-white"
                    />

                    <Input
                        name="trainer"
                        placeholder="Trainer Name"
                        value={form.trainer}
                        onChange={handleChange}
                        className="bg-[#0B110D] border-[#53627A]/50 text-white placeholder:text-[#A5AAA1]"
                    />

                    <Input
                        name="assignedTo"
                        placeholder="Employee ID"
                        value={form.assignedTo}
                        onChange={handleChange}
                        className="bg-[#0B110D] border-[#53627A]/50 text-white placeholder:text-[#A5AAA1]"
                    />

                    <div className="flex gap-2">

                        <Button
                            type="submit"
                            disabled={saving}
                            className="bg-[#53627A] hover:bg-[#63738D] text-white"
                        >
                            {saving
                                ? "Saving..."
                                : editingId
                                ? "Update Training"
                                : "Create Training"}
                        </Button>

                        {editingId && (
                            <Button
                                type="button"
                                onClick={handleCancelEdit}
                                className="bg-[#73692A] hover:bg-[#887C35] text-white"
                            >
                                Cancel
                            </Button>
                        )}

                    </div>

                </form>
            </div>

            {/* Messages */}
            {error && (
                <p className="text-red-400 text-sm bg-red-950/30 p-3 rounded-lg">
                    {error}
                </p>
            )}

            {success && (
                <p className="text-green-400 text-sm bg-green-950/30 p-3 rounded-lg">
                    {success}
                </p>
            )}

            {/* Training List */}
            <h2 className="text-xl font-semibold text-white">
                Training Programs
            </h2>

            {loading ? (
                <p className="text-[#A5AAA1] text-center py-6">
                    Loading trainings...
                </p>
            ) : trainings.length === 0 ? (
                <p className="text-[#A5AAA1] text-center py-6">
                    No trainings found.
                </p>
            ) : (

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                    {trainings.map((training) => {

                        const assignedUsers = Array.isArray(training.assignedTo)
                            ? training.assignedTo
                            : training.assignedTo
                            ? [training.assignedTo]
                            : [];

                        const assignedNames = assignedUsers.map((user) =>
                            typeof user === "object"
                                ? user.name || user._id
                                : user
                        ).filter(Boolean);

                        return (
                            <div
                                key={training._id}
                                className="bg-[#162A2E] border border-[#53627A]/40 p-4 rounded-xl shadow space-y-2 text-white"
                            >

                                <h3 className="text-lg font-semibold text-white">
                                    {training.title}
                                </h3>

                                <p className="text-[#A5AAA1] text-sm">
                                    {training.description}
                                </p>

                                <p>
                                    <strong>Date:</strong>{" "}
                                    {training.date
                                        ? new Date(training.date).toLocaleDateString()
                                        : "N/A"}
                                </p>

                                <p>
                                    <strong>Trainer:</strong>{" "}
                                    {training.trainer || "N/A"}
                                </p>

                                <p>
                                    <strong>Assigned To:</strong>{" "}
                                    <span className="text-[#A5AAA1]">
                                        {assignedNames.length > 0
                                            ? assignedNames.join(", ")
                                            : "Not assigned"}
                                    </span>
                                </p>

                                <div className="flex gap-2 pt-2">

                                    <Button
                                        type="button"
                                        disabled={saving || deletingId !== null}
                                        onClick={() => handleEdit(training)}
                                        className="bg-[#53627A] hover:bg-[#63738D] text-white"
                                    >
                                        Edit
                                    </Button>

                                    <Button
                                        type="button"
                                        disabled={deletingId !== null || saving}
                                        onClick={() => handleDelete(training._id)}
                                        className="bg-[#73692A] hover:bg-[#887C35] text-white"
                                    >
                                        {deletingId === training._id
                                            ? "Deleting..."
                                            : "Delete"}
                                    </Button>

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
};

export default TrainingManagement;
