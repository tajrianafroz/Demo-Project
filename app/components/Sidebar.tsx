"use client";

import { useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import {
  Home,
  LayoutDashboard,
  Settings,
  LogOut,
  FileText,
  ChevronUp,
  ChevronDown,
} from "lucide-react";

export default function Sidebar({ open }: { open: boolean }) {
  const [isDashboardOpen, setDashboardOpen] = useState(false);

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Logged Out!",
          text: "You have been successfully logged out.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div
      className={`fixed top-0 left-0 h-full bg-white text-black p-5 pt-20 
        transition-all duration-300 z-40 
        ${open ? "w-64" : "w-0 overflow-hidden"}`}
    >
      <ul className="space-y-5">
        {/* Home */}
        <Link href="/">
          <li className="flex items-center gap-3 hover:bg-gray-300 p-2 rounded cursor-pointer">
            <Home size={20} /> Home
          </li>
        </Link>

        {/* Dashboard Toggle */}
        <li
          className="flex items-center gap-3 hover:bg-gray-300 p-2 rounded cursor-pointer"
          onClick={() => setDashboardOpen(!isDashboardOpen)}
        >
          <LayoutDashboard size={20} /> Dashboard
          <span className="ml-auto">
            {isDashboardOpen ? <ChevronUp /> : <ChevronDown />}
          </span>
        </li>

        {/* Sub-menu */}
        {isDashboardOpen && (
          <ul className="ml-6 space-y-2">
            <Link href="/dashboard/reports">
              <li className="flex items-center gap-2 hover:bg-gray-200 p-2 rounded cursor-pointer">
                <FileText size={18} /> Reports
              </li>
            </Link>

            <Link href="/dashboard/settings">
              <li className="flex items-center gap-2 hover:bg-gray-200 p-2 rounded cursor-pointer">
                <Settings size={18} /> Settings
              </li>
            </Link>
          </ul>
        )}

        {/* Log-out */}
        <li
          className="flex items-center gap-3 hover:bg-gray-300 p-2 rounded cursor-pointer"
          onClick={handleLogout}
        >
          <LogOut size={20} /> Logout
        </li>
      </ul>
    </div>
  );
}
