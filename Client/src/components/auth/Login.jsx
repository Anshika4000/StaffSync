import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

import { login } from "@/api/api";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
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
            const data = await login(form);

            alert("Login Successful!");

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            const role = data.user?.role;

            if (role === "Employee") {
                navigate("/employee");
            } else if (role === "HR") {
                navigate("/hr");
            } else if (role === "Manager") {
                navigate("/manager");
            } else {
                navigate("/");
            }

        } catch (error) {
            alert(error.response?.data?.message || "Login failed");
            console.log(error);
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

        {/* Login Section */}
        <main className="flex-1 flex items-center justify-center px-4 py-12 relative">

            {/* Background Decoration */}
            <div className="absolute w-72 h-72 bg-[#53627A]/10 rounded-full blur-3xl top-10 left-10 pointer-events-none" />
            <div className="absolute w-72 h-72 bg-[#73692A]/10 rounded-full blur-3xl bottom-10 right-10 pointer-events-none" />

            {/* Login Card */}
            <Card className="relative w-full max-w-md bg-[#162A2E] border border-[#53627A]/30 shadow-2xl rounded-2xl overflow-hidden">

                {/* Top Accent */}
                <div className="h-1.5 bg-[#73692A]" />

                <CardHeader className="space-y-3 pt-9">
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-[#53627A]/20 flex items-center justify-center mb-2">
                        <span className="text-2xl font-bold text-[#73692A]">
                            S
                        </span>
                    </div>

                    <CardTitle className="text-3xl font-bold text-white text-center">
                        Welcome Back
                    </CardTitle>

                    <p className="text-sm text-[#53627A] text-center">
                        Sign in to continue to your StaffSync account
                    </p>
                </CardHeader>

                <CardContent className="px-8 pb-9 pt-4">
                    <form onSubmit={handleSubmit} className="space-y-5">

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
                                placeholder="Enter your password"
                                value={form.password}
                                onChange={handleChange}
                                className="h-12 bg-[#0B110D]/70 text-white border-[#53627A]/40 focus-visible:ring-[#73692A] placeholder:text-[#53627A] rounded-lg"
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 bg-[#73692A] hover:bg-[#857a32] text-white font-semibold rounded-lg transition-all duration-200 shadow-md"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </Button>

                        <div className="flex items-center gap-3 pt-2">
                            <div className="flex-1 h-px bg-[#53627A]/30" />
                            <span className="text-xs text-[#53627A]">
                                NEW TO STAFFSYNC?
                            </span>
                            <div className="flex-1 h-px bg-[#53627A]/30" />
                        </div>

                        <p className="text-[#53627A] text-sm text-center">
                            Don't have an account?{" "}
                            <span
                                onClick={() => navigate("/register")}
                                className="text-[#B6A85B] font-semibold hover:text-white hover:underline cursor-pointer transition-colors"
                            >
                                Register
                            </span>
                        </p>

                    </form>
                </CardContent>

            </Card>
        </main>
    </div>
);
};

export default Login;