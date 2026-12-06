import React, { useEffect, useState } from "react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    getAllEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
} from "@/api/api";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const initialForm = {
    name: "",
    email: "",
    department: "",
    position: "",
    salary: "",
    joinDate: "",
    phone: "",
    address: "",
};

const EmployeeCRUD = () => {
    const [employees, setEmployees] = useState([]);
    const [formData, setFormData] = useState(initialForm);

    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch all employees
    const fetchEmployees = async () => {
        try {
            const res = await getAllEmployees();

            const data = Array.isArray(res)
                ? res
                : Array.isArray(res?.employees)
                ? res.employees
                : Array.isArray(res?.data)
                ? res.data
                : [];

            setEmployees(data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch employees"
            );
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Reset form
    const resetForm = () => {
        setFormData(initialForm);
        setEditingId(null);
    };

    // Create or update employee
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const payload = {
                ...formData,
                salary: Number(formData.salary),
            };

            if (editingId) {
                await updateEmployee(editingId, payload);
                setSuccess("Employee updated successfully!");
            } else {
                await createEmployee(payload);
                setSuccess("Employee added successfully!");
            }

            resetForm();
            await fetchEmployees();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    // Load employee details into form
    const handleEdit = (employee) => {
        setEditingId(employee._id);

        setFormData({
            name: employee.name || "",
            email: employee.email || "",
            department: employee.department || "",
            position: employee.position || "",
            salary: employee.salary ?? "",
            joinDate: employee.joinDate
                ? new Date(employee.joinDate).toISOString().split("T")[0]
                : "",
            phone: employee.phone || "",
            address: employee.address || "",
        });

        setError("");
        setSuccess("");
    };

    // Delete employee
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) return;

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            await deleteEmployee(id);

            setSuccess("Employee deleted successfully!");

            if (editingId === id) {
                resetForm();
            }

            await fetchEmployees();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete employee"
            );
        } finally {
            setLoading(false);
        }
    };

    
return (
    <div className="min-h-screen bg-[#0B110D] p-4 text-white md:p-7">

        <div className="mx-auto max-w-7xl">

            {/* Page Heading */}
            <div className="mb-7">
                <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
                    Employee Management
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                    Create, view, update and manage employee records.
                </p>
            </div>

            {/* Employee Form */}
            <Card className="overflow-hidden rounded-2xl border border-[#53627A]/30 bg-[#162A2E] text-white shadow-xl">

                <CardHeader className="border-b border-[#53627A]/20 px-5 py-5 md:px-6">
                    <CardTitle className="text-lg font-semibold text-white">
                        {editingId ? "Update Employee" : "Add New Employee"}
                    </CardTitle>

                    <p className="text-sm text-gray-400">
                        Enter employee details below.
                    </p>
                </CardHeader>

                <CardContent className="p-5 md:p-6">

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2 lg:grid-cols-3">

                            {/* Name */}
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-sm font-medium text-gray-300">
                                    Name
                                </Label>
                                <Input
                                    id="name"
                                    name="name"
                                    placeholder="Employee name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium text-gray-300">
                                    Email
                                </Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="Email address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Department */}
                            <div className="space-y-2">
                                <Label htmlFor="department" className="text-sm font-medium text-gray-300">
                                    Department
                                </Label>
                                <Input
                                    id="department"
                                    name="department"
                                    placeholder="Department"
                                    value={formData.department}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Position */}
                            <div className="space-y-2">
                                <Label htmlFor="position" className="text-sm font-medium text-gray-300">
                                    Position
                                </Label>
                                <Input
                                    id="position"
                                    name="position"
                                    placeholder="Job position"
                                    value={formData.position}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Salary */}
                            <div className="space-y-2">
                                <Label htmlFor="salary" className="text-sm font-medium text-gray-300">
                                    Salary
                                </Label>
                                <Input
                                    id="salary"
                                    name="salary"
                                    type="number"
                                    min="0"
                                    placeholder="Salary"
                                    value={formData.salary}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Join Date */}
                            <div className="space-y-2">
                                <Label htmlFor="joinDate" className="text-sm font-medium text-gray-300">
                                    Join Date
                                </Label>
                                <Input
                                    id="joinDate"
                                    name="joinDate"
                                    type="date"
                                    value={formData.joinDate}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white [color-scheme:dark] focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <Label htmlFor="phone" className="text-sm font-medium text-gray-300">
                                    Phone
                                </Label>
                                <Input
                                    id="phone"
                                    name="phone"
                                    placeholder="Phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                            {/* Address */}
                            <div className="space-y-2">
                                <Label htmlFor="address" className="text-sm font-medium text-gray-300">
                                    Address
                                </Label>
                                <Input
                                    id="address"
                                    name="address"
                                    placeholder="Employee address"
                                    value={formData.address}
                                    onChange={handleChange}
                                    className="h-11 rounded-lg border-[#53627A]/40 bg-[#0B110D] text-white placeholder:text-gray-500 focus-visible:ring-[#53627A]"
                                />
                            </div>

                        </div>

                        {/* Error and Success Messages */}
                        {error && (
                            <p className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                                {error}
                            </p>
                        )}

                        {success && (
                            <p className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm text-green-400">
                                {success}
                            </p>
                        )}

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-3 border-t border-[#53627A]/20 pt-5">

                            <Button
                                type="submit"
                                disabled={loading}
                                className="min-w-[160px] rounded-lg bg-[#53627A] px-6 text-white hover:bg-[#64758F] disabled:opacity-50"
                            >
                                {loading
                                    ? "Processing..."
                                    : editingId
                                    ? "Update Employee"
                                    : "Add Employee"}
                            </Button>

                            {editingId && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={resetForm}
                                    className="rounded-lg border-[#53627A]/50 bg-transparent px-6 text-gray-300 hover:bg-[#53627A]/20 hover:text-white"
                                >
                                    Cancel
                                </Button>
                            )}

                        </div>

                    </form>
                </CardContent>
            </Card>

            {/* Employee Table */}
            <Card className="mt-7 overflow-hidden rounded-2xl border border-[#53627A]/30 bg-[#162A2E] text-white shadow-xl">

                <CardHeader className="border-b border-[#53627A]/20 px-5 py-5 md:px-6">

                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <CardTitle className="text-lg font-semibold text-white">
                                Employee Records
                            </CardTitle>

                            <p className="mt-1 text-sm text-gray-400">
                                Manage your organization's employee information.
                            </p>
                        </div>

                        <span className="rounded-lg border border-[#73692A]/40 bg-[#73692A]/15 px-3 py-1.5 text-sm font-medium text-[#D4C77B]">
                            Total: {employees.length}
                        </span>
                    </div>

                </CardHeader>

                <CardContent className="p-4 md:p-6">

                    {loading ? (

                        <p className="py-10 text-center text-sm text-gray-400">
                            Loading employees...
                        </p>

                    ) : employees.length === 0 ? (

                        <div className="py-12 text-center">
                            <p className="text-base font-semibold text-white">
                                No Employees Found
                            </p>

                            <p className="mt-2 text-sm text-gray-400">
                                Add your first employee using the form above.
                            </p>
                        </div>

                    ) : (

                        <div className="w-full overflow-x-auto rounded-xl border border-[#53627A]/25">

                            <Table>

                                <TableHeader>
                                    <TableRow className="border-b border-[#53627A]/30 bg-[#0B110D] hover:bg-[#0B110D]">

                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Name</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Email</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Department</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Position</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Salary</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Join Date</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Phone</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Address</TableHead>
                                        <TableHead className="whitespace-nowrap px-4 py-4 text-center text-xs font-semibold uppercase tracking-wide text-[#AAB5C5]">Actions</TableHead>

                                    </TableRow>
                                </TableHeader>

                                <TableBody>

                                    {employees.map((employee) => (

                                        <TableRow
                                            key={employee._id}
                                            className="border-b border-[#53627A]/20 transition-colors hover:bg-[#53627A]/10"
                                        >

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-sm font-medium text-white">
                                                {employee.name}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-400">
                                                {employee.email}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                {employee.department}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                {employee.position}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-sm text-gray-300">
                                                ₹{Number(employee.salary).toLocaleString("en-IN")}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-400">
                                                {employee.joinDate
                                                    ? new Date(employee.joinDate).toLocaleDateString("en-IN")
                                                    : "-"}
                                            </TableCell>

                                            <TableCell className="whitespace-nowrap px-4 py-4 text-xs text-gray-400">
                                                {employee.phone || "-"}
                                            </TableCell>

                                            <TableCell className="max-w-[200px] px-4 py-4 text-xs text-gray-400">
                                                <p className="truncate" title={employee.address}>
                                                    {employee.address || "-"}
                                                </p>
                                            </TableCell>

                                            <TableCell className="px-4 py-4">
                                                <div className="flex items-center justify-center gap-2">

                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleEdit(employee)}
                                                        className="h-8 rounded-lg border-[#53627A] bg-transparent px-3 text-xs text-[#AAB8CC] hover:bg-[#53627A] hover:text-white"
                                                    >
                                                        Edit
                                                    </Button>

                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() => handleDelete(employee._id)}
                                                        disabled={loading}
                                                        className="h-8 rounded-lg border-red-500/50 bg-transparent px-3 text-xs text-red-400 hover:bg-red-500 hover:text-white"
                                                    >
                                                        Delete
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

export default EmployeeCRUD;
