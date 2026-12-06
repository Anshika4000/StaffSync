import React, { useState } from "react";
import AnnouncementManager from "@/components/hr/AnnouncementManager";
import AttendanceSummary from "@/components/hr/AttendanceSummary";
import EmployeeCRUD from "@/components/hr/EmployeeCRUD";
import LeaveApplication from "@/components/hr/LeaveApplication";

const HrDashboard = () => {
  const [activeTab, setActiveTab] = useState("leaves");

  const renderContent = () => {
    switch (activeTab) {
      case "leaves":
        return <LeaveApplication />;

      case "employees":
        return <EmployeeCRUD />;

      case "announcements":
        return <AnnouncementManager />;

      case "attendance":
        return <AttendanceSummary />;

      default:
        return null;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.replace("/login");
  };

  const tabs = [
    { id: "leaves", label: "Leave Applications" },
    { id: "employees", label: "Employee Management" },
    { id: "announcements", label: "Announcements" },
    { id: "attendance", label: "Attendance" },
  ];



return (
    <div className="min-h-screen bg-[#0B110D] text-white">

        {/* Navbar */}
        <nav className="bg-[#162A2E] border-b border-[#53627A]/30 px-6 md:px-10 py-5 flex justify-between items-center">

            <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                  Staff<span className="text-[#A99B50]">Sync</span>
                </h1>
                <p className="text-xs text-gray-400 mt-1">
                    Human Resource Management
                </p>
            </div>

            <button
                onClick={handleLogout}
                className="bg-[#53627A] hover:bg-[#64758F] transition-all text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-md"
            >
                Logout
            </button>

        </nav>

        {/* Dashboard */}
        <main className="max-w-7xl mx-auto px-5 md:px-8 py-9">

            {/* Dashboard Heading */}
            <div className="mb-8">
                <p className="text-sm font-medium text-[#73692A] uppercase tracking-[0.2em] mb-2">
                    HR Workspace
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-white">
                    HR Dashboard
                </h1>

                <p className="text-sm text-gray-400 mt-2">
                    Manage employees, attendance, leaves and organization updates.
                </p>
            </div>

            {/* Tabs */}
            <div className="bg-[#162A2E] border border-[#53627A]/30 rounded-xl p-2 mb-7">

                <div className="flex gap-2 overflow-x-auto">

                    {tabs.map((tab) => (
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

                {renderContent()}

            </div>

        </main>

    </div>
)
};

export default HrDashboard;