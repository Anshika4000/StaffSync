import React, { useState } from "react";
import DashboardUpdates from "@/components/employee/Announcement";
import LeaveApply from "@/components/employee/LeaveApply";
import LeaveList from "@/components/employee/LeaveList";
import Attendance from "@/components/employee/Attendance";
import { getMyLeaves } from "@/api/api";

const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState("announcements");
  const [leaves, setLeaves] = useState([]);
  const [user, setUser] = useState(() => {
  return JSON.parse(localStorage.getItem("user")) || {};
});

  // Fetch employee leaves
  const fetchLeaves = async () => {
    try {
      const data = await getMyLeaves();
      setLeaves(data.leaves || data);
    } catch (error) {
      console.error(
        "Error fetching leaves:",
        error.response?.data?.message || error.message
      );
    }
  };

  // Handle tab changes
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);

    if (tabId === "leaves") {
      fetchLeaves();
    }
  };

  // Refresh leaves after applying
  const handleLeaveApplied = () => {
    fetchLeaves();
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.replace("/login");
  };

  // Render active tab content
  const renderContent = () => {
    switch (activeTab) {
      case "announcements":
        return <DashboardUpdates />;

      case "leaves":
        return (
          <div className="space-y-6">
            <LeaveApply onApplied={handleLeaveApplied} />
            <LeaveList leaves={leaves} />
          </div>
        );

      case "attendance":
        return <Attendance />;

      case "profile":
return (
  <div className="max-w-2xl bg-[#162A2E] border border-[#53627A]/30 rounded-2xl p-7 shadow-xl">

    <div className="mb-7">
      <h2 className="text-2xl font-semibold text-white">
        My Profile
      </h2>
      <p className="text-sm text-[#53627A] mt-1">
        View your personal account information
      </p>
    </div>

    <div className="space-y-5">

      <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-4">
        <p className="text-sm text-[#53627A] mb-2">
          Full Name
        </p>
        <p className="text-white font-medium text-lg">
          {user.name || "Not available"}
        </p>
      </div>

      <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-4">
        <p className="text-sm text-[#53627A] mb-2">
          Email Address
        </p>
        <p className="text-white font-medium text-lg break-all">
          {user.email || "Not available"}
        </p>
      </div>

      <div className="bg-[#0B110D]/60 border border-[#53627A]/20 rounded-xl p-4">
        <p className="text-sm text-[#53627A] mb-2">
          Role
        </p>

        <span className="inline-block bg-[#73692A]/20 text-[#C7B96B] border border-[#73692A]/40 px-4 py-1.5 rounded-lg capitalize text-sm font-medium">
          {user.role || "Not available"}
        </span>
      </div>

    </div>
  </div>
);

      default:
        return <DashboardUpdates />;
    }
  };

  return (
  <div className="min-h-screen bg-[#0B110D] text-white">

    {/* Navbar */}
    <nav className="bg-[#162A2E] border-b border-[#53627A]/30 px-6 md:px-10 py-5 flex justify-between items-center">

      <div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          Staff<span className="text-[#A99B50]">Sync</span>
        </h1>
        <p className="text-xs text-[#53627A] mt-1">
          Human Resource Mangement
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="bg-[#53627A] hover:bg-[#64758F] transition-all text-white text-sm font-medium px-5 py-2.5 rounded-lg shadow-md"
      >
        Logout
      </button>

    </nav>

    {/* Dashboard Content */}
    <main className="max-w-6xl mx-auto px-5 md:px-8 py-10">

      {/* Page Heading */}
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Employee Dashboard
        </h2>
        <p className="text-[#53627A] mt-2 text-sm">
          Manage your activities and stay updated.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-[#162A2E] border border-[#53627A]/25 rounded-xl p-2 mb-8 flex gap-2 overflow-x-auto">

        {[
          { id: "announcements", label: "Announcements" },
          { id: "leaves", label: "Leaves" },
          { id: "attendance", label: "Attendance" },
          { id: "profile", label: "Profile" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-5 py-3 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-[#53627A] text-white shadow-md"
                : "text-[#9AA5B2] hover:bg-[#53627A]/15 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}

      </div>

      {/* Active Tab Content */}
      <div className="min-w-0">
        {renderContent()}
      </div>

    </main>
  </div>
)
};

export default EmployeeDashboard;
