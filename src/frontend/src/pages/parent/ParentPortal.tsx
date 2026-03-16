import {
  Calendar,
  Heart,
  Home,
  LogOut,
  MessageCircle,
  Monitor,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import ParentActivityMonitor from "./ParentActivityMonitor";
import ParentBookings from "./ParentBookings";
import ParentChat from "./ParentChat";
import ParentDashboard from "./ParentDashboard";
import ParentForum from "./ParentForum";

type ParentTab = "dashboard" | "chat" | "forum" | "bookings" | "monitor";

export default function ParentPortal({ profile }: { profile: UserProfile }) {
  const [tab, setTab] = useState<ParentTab>("dashboard");
  const { clear } = useInternetIdentity();

  const navItems: { id: ParentTab; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Home", icon: <Home className="w-5 h-5" /> },
    { id: "chat", label: "Chat", icon: <MessageCircle className="w-5 h-5" /> },
    { id: "forum", label: "Forum", icon: <Users className="w-5 h-5" /> },
    {
      id: "bookings",
      label: "Sessions",
      icon: <Calendar className="w-5 h-5" />,
    },
    { id: "monitor", label: "Monitor", icon: <Monitor className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 flex">
      <aside className="w-64 bg-white border-r border-pink-100 flex flex-col shadow-sm hidden md:flex">
        <div className="p-6 border-b border-pink-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
              <Heart className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              Renova
            </span>
          </div>
          <div className="mt-4">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
              Parent Portal
            </p>
            <p className="font-semibold text-gray-700">{profile.username}</p>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`parent.nav.${item.id}.link`}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                tab === item.id
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md"
                  : "text-gray-500 hover:bg-pink-50 hover:text-pink-600"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-pink-100">
          <button
            type="button"
            data-ocid="parent.logout.button"
            onClick={clear}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 flex md:hidden z-50">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            data-ocid={`parent.mobile.nav.${item.id}.link`}
            onClick={() => setTab(item.id)}
            className={`flex-1 flex flex-col items-center py-3 text-xs gap-1 transition-colors ${
              tab === item.id ? "text-pink-600" : "text-gray-400"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        {tab === "dashboard" && <ParentDashboard profile={profile} />}
        {tab === "chat" && <ParentChat profile={profile} />}
        {tab === "forum" && <ParentForum profile={profile} />}
        {tab === "bookings" && <ParentBookings />}
        {tab === "monitor" && <ParentActivityMonitor />}
      </main>
    </div>
  );
}
