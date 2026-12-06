import React, { useState } from "react";
import { Button } from "@/components/ui/button";

import LeaveApplication from "@/components/manager/LeaveApplication";
import TrainingManagement from "@/components/manager/TrainingManagement";

const ManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState("leave");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.replace("/login");
  };

return (
    <div className="min-h-screen bg-[#0B110D] flex flex-col text-white">

        {/* Navbar */}
        <nav className="w-full bg-[#162A2E] border-b border-[#53627A]/30 flex items-center justify-between px-6 md:px-10 py-5 shadow-lg">

            <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                    Manager Dashboard
                </h1>
                <p className="text-xs text-[#A5AAA1] mt-1">
                    Human Resource Management
                </p>
            </div>

            <Button
                onClick={handleLogout}
                className="bg-[#53627A] hover:bg-[#63738D] text-white px-5 rounded-lg transition-colors"
            >
                Logout
            </Button>

        </nav>

        {/* Main Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-8 py-10">

            {/* Welcome Section */}
            <div className="mb-8">
                <p className="text-sm font-medium text-[#73692A] uppercase tracking-[0.2em] mb-2">
                    Manager Workspace
                </p>

                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                    Manager Dashboard
                </h2>

                <p className="text-[#A5AAA1] mt-2 text-sm md:text-base">
                    Manage employee leave applications and training activities.
                </p>
            </div>

        {/* Dashboard Tabs */}
        <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-xl p-2 mb-7">

            <div className="flex gap-2 overflow-x-auto">

                {[
                    { id: "leave", label: "Leave Applications" },
                    { id: "training", label: "Training & Development" }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-5 py-3 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                            activeTab === tab.id
                                ? "bg-[#53627A] text-white shadow-md"
                                : "text-gray-400 hover:text-white hover:bg-[#53627A]/20"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}

            </div>

        </div>

        {/* Dynamic Content */}
        <div className="bg-[#162A2E]/70 border border-[#53627A]/25 rounded-2xl p-4 sm:p-6 shadow-xl min-w-0">

            {activeTab === "leave" && <LeaveApplication />}

            {activeTab === "training" && <TrainingManagement />}

        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#A5AAA1]/60 mt-8">
            StaffSync · Manager Workspace
        </p> 

        </main>

    </div>
);

};

export default ManagerDashboard;
