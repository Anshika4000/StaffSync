import React, { useState } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { register } from "@/api/api";
import { useNavigate } from "react-router-dom";

const Register = ({ setIsLogin }) => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await register({
                ...form,
                role: "Employee"
            });

            alert("Registration Successful!");

            setIsLogin?.(true);
            navigate("/login");

        } catch (err) {
            alert(
                err.response?.data?.message || "Registration failed"
            );
            console.log(err);
        } finally {
            setLoading(false);
        }
    };


return (
    <div className="min-h-screen bg-[#0B110D] flex flex-col">

        {/* Header */}
        <header className="flex justify-between items-center px-8 py-5 border-b border-[#53627A]/20 bg-[#162A2E]">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
            Staff<span className="text-[#A99B50]">Sync</span>
            </h1>

            <Button
                onClick={() => navigate("/login")}
                className="bg-[#73692A] hover:bg-[#857a32] text-white font-semibold rounded-lg px-5"
            >
                Login / Register
            </Button>
        </header>

        {/* Register Section */}
        <main className="flex-1 flex justify-center items-center px-4 py-10 relative">

            {/* Background Decoration */}
            <div className="absolute w-72 h-72 bg-[#53627A]/10 rounded-full blur-3xl top-10 left-10 pointer-events-none" />
            <div className="absolute w-72 h-72 bg-[#73692A]/10 rounded-full blur-3xl bottom-10 right-10 pointer-events-none" />

            {/* Register Card */}
            <Card className="relative w-full max-w-md bg-[#162A2E] border border-[#53627A]/30 shadow-2xl rounded-2xl overflow-hidden">

                {/* Top Accent */}
                <div className="h-1.5 bg-[#73692A]" />

                <CardHeader className="space-y-3 pt-8">
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-[#53627A]/20 flex items-center justify-center mb-2">
                        <span className="text-2xl font-bold text-[#B6A85B]">
                            S
                        </span>
                    </div>

                    <CardTitle className="text-3xl font-bold text-white text-center">
                        Create Account
                    </CardTitle>

                    <p className="text-sm text-[#8C9AA8] text-center">
                        Join StaffSync and get started
                    </p>
                </CardHeader>

                <CardContent className="px-8 pb-8 pt-3">
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div className="space-y-2">
                            <Label className="text-[#D5D8D2] font-medium">
                                Full Name
                            </Label>

                            <Input
                                name="name"
                                type="text"
                                placeholder="Enter your name"
                                value={form.name}
                                onChange={handleChange}
                                className="h-12 bg-[#0B110D]/70 text-white border-[#53627A]/40 focus-visible:ring-[#73692A] placeholder:text-[#53627A] rounded-lg"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[#D5D8D2] font-medium">
                                Email Address
                            </Label>

                            <Input
                                name="email"
                                type="email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={handleChange}
                                className="h-12 bg-[#0B110D]/70 text-white border-[#53627A]/40 focus-visible:ring-[#73692A] placeholder:text-[#53627A] rounded-lg"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-[#D5D8D2] font-medium">
                                Password
                            </Label>

                            <Input
                                name="password"
                                type="password"
                                placeholder="Create a password"
                                value={form.password}
                                onChange={handleChange}
                                className="h-12 bg-[#0B110D]/70 text-white border-[#53627A]/40 focus-visible:ring-[#73692A] placeholder:text-[#53627A] rounded-lg"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 mt-4 bg-[#73692A] hover:bg-[#857a32] text-white font-semibold rounded-lg transition-all duration-200 shadow-md"
                            disabled={loading}
                        >
                            {loading ? "Registering..." : "Register"}
                        </Button>

                        <div className="flex items-center gap-3 pt-2">
                            <div className="flex-1 h-px bg-[#53627A]/30" />
                            <span className="text-xs text-[#53627A]">
                                ALREADY A MEMBER?
                            </span>
                            <div className="flex-1 h-px bg-[#53627A]/30" />
                        </div>

                        <p className="text-[#8C9AA8] text-sm text-center">
                            Already have an account?{" "}

                            <span
                                onClick={() => navigate("/login")}
                                className="text-[#B6A85B] font-semibold hover:text-white hover:underline cursor-pointer transition-colors"
                            >
                                Login
                            </span>
                        </p>

                    </form>
                </CardContent>

            </Card>
        </main>
    </div>
)
};

export default Register;
