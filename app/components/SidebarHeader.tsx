"use client";

import { PanelRight } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface SidebarHeaderProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function SidebarHeader({ open, setOpen }: SidebarHeaderProps) {
  return (
    <button
      onClick={() => setOpen(!open)}
      className="fixed top-5 left-5 z-50 p-2 bg-transparent text-black rounded cursor-pointer"
    >
      <PanelRight />
    </button>
  );
}
