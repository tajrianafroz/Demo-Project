"use client";

import { useState } from "react";
import Sidebar from "@/app/components/Sidebar";
import SidebarHeader from "@/app/components/SidebarHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full">
      {/* Sidebar Toggle Icon */}
      <SidebarHeader open={open} setOpen={setOpen} />

      {/* Sidebar */}
      <Sidebar open={open} />

      {/* Main Content Area */}
      <div
        className={`transition-all duration-300 w-full p-10 
          ${open ? "ml-64" : "ml-16"}`}
      >
        {children}
      </div>
    </div>
  );
}
