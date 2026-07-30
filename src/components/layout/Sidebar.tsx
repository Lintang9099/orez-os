"use client";

import {
  LayoutDashboard,
  FolderKanban,
  Calendar,
  Image,
  Users,
  Bot,
  Settings,
} from "lucide-react";

const menus = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: FolderKanban, label: "Campaign" },
  { icon: Calendar, label: "Calendar" },
  { icon: Image, label: "Assets" },
  { icon: Users, label: "Team" },
  { icon: Bot, label: "AI Studio" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-950">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white">
          OREZ
        </h1>
      </div>

      <nav className="space-y-2 px-3">
        {menus.map((menu) => (
          <button
            key={menu.label}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
          >
            <menu.icon size={20} />
            {menu.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}