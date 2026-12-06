import React from "react";
import {
  Users,
  CalendarCheck,
  BriefcaseBusiness,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

const features = [
  {
    icon: Users,
    title: "Employee Management",
    description:
      "Manage employee records, roles, departments and information efficiently.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: CalendarCheck,
    title: "Attendance & Leave",
    description:
      "Track attendance and manage leave applications and approvals easily.",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    icon: BriefcaseBusiness,
    title: "HR & Manager Tools",
    description:
      "Manage team announcements, employee performance and training modules.",
    color: "text-yellow-400",
    bg: "bg-yellow-500/10",
  },
  {
    icon: GraduationCap,
    title: "Employee Growth",
    description:
      "Monitor employee development and assign professional training programs.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
  },
];

const Home = () => {

return (
  <div className="h-[100svh] w-full overflow-hidden bg-[#0B110D] text-white flex flex-col">

    {/* Navbar */}
    <header className="h-14 shrink-0 flex items-center justify-between px-5 sm:px-8 bg-[#162A2E] border-b border-[#53627A]/30 shadow-md">

      <a href="/" className="text-xl font-bold tracking-tight">
        <span className="text-white">Staff</span>
        <span className="text-[#B6A85B]">Sync</span>
      </a>

      <Button
        asChild
        size="sm"
        className="bg-[#73692A] hover:bg-[#857a32] text-white font-semibold rounded-md shadow-sm"
      >
        <a href="/login">Login / Register</a>
      </Button>
    </header>

    {/* Main Content */}
    <main className="flex-1 min-h-0 flex flex-col items-center justify-center px-4 sm:px-8 relative">

      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#53627A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-[#73692A]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="relative text-center max-w-3xl mx-auto mb-9 sm:mb-12">

        <p className="text-[#B6A85B] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-3">
          Smart Workforce Management
        </p>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-white">
          Empower Your Workforce with{" "}
          <span className="text-[#B6A85B]">
            StaffSync
          </span>
        </h1>

        <p className="text-[#9AA6A0] text-xs sm:text-sm mt-4 max-w-xl mx-auto leading-relaxed">
          A smart Human Resource Management platform designed
          to simplify attendance tracking, leave management,
          employee records and communication across teams.
        </p>

        <Button
          asChild
          className="mt-6 bg-[#73692A] hover:bg-[#857a32] text-white px-7 h-10 rounded-lg shadow-lg shadow-black/20 transition-all duration-300"
        >
          <a href="/login">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>

      </section>

      {/* Features Section */}
      <section className="relative w-full max-w-5xl">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Card
                key={index}
                className="bg-[#162A2E] border border-[#53627A]/30 hover:border-[#73692A] hover:bg-[#1B3438] hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 transition-all duration-300 rounded-xl"
              >
                <CardContent className="p-4 sm:p-5 text-center flex flex-col items-center">

                  <div className={`p-2.5 rounded-lg ${feature.bg} mb-3`}>
                    <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${feature.color}`} />
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-white mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-[10px] sm:text-xs text-[#9AA6A0] leading-relaxed">
                    {feature.description}
                  </p>

                </CardContent>
              </Card>
            );
          })}

        </div>
      </section>

    </main>

    {/* Footer */}
    <footer className="h-14 shrink-0 border-t border-[#53627A]/20 flex items-center justify-center px-3 bg-[#162A2E]">

      <p className="text-[10px] sm:text-xs text-[#8C9AA8] text-center">
        © 2026 StaffSync — Empowering Teams, Simplifying Workflows.
      </p>

    </footer>

  </div>
);
};

export default Home;
