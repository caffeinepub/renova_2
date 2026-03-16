import {
  Gamepad2,
  Home,
  LogOut,
  MessageCircle,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import KidsActivities from "./KidsActivities";
import KidsChat from "./KidsChat";
import KidsCommunity from "./KidsCommunity";
import KidsHome from "./KidsHome";

type KidsTab = "home" | "community" | "activities" | "chat";

export default function KidsPortal({ profile }: { profile: UserProfile }) {
  const [tab, setTab] = useState<KidsTab>("home");
  const { clear } = useInternetIdentity();

  const navItems: { id: KidsTab; label: string; icon: React.ReactNode }[] = [
    { id: "home", label: "Home", icon: <Home className="w-6 h-6" /> },
    { id: "community", label: "Friends", icon: <Users className="w-6 h-6" /> },
    {
      id: "activities",
      label: "Activities",
      icon: <Gamepad2 className="w-6 h-6" />,
    },
    { id: "chat", label: "Chat", icon: <MessageCircle className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50 flex flex-col">
      <header className="bg-white border-b border-blue-100 px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <span className="font-bold text-lg bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Renova
            </span>
            <span className="ml-1 text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-semibold">
              Kids
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-semibold text-gray-700">
            {profile.username}
          </span>
          <button
            type="button"
            data-ocid="kids.logout.button"
            onClick={clear}
            className="text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-auto pb-20">
        {tab === "home" && <KidsHome profile={profile} />}
        {tab === "community" && <KidsCommunity />}
        {tab === "activities" && <KidsActivities />}
        {tab === "chat" && <KidsChat profile={profile} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 flex shadow-lg">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            data-ocid={`kids.nav.${item.id}.link`}
            onClick={() => setTab(item.id)}
            className={`flex-1 flex flex-col items-center py-3 gap-1 text-xs font-semibold transition-all ${
              tab === item.id
                ? "text-blue-600"
                : "text-gray-400 hover:text-blue-400"
            }`}
          >
            <div
              className={`p-1.5 rounded-xl transition-all ${tab === item.id ? "bg-blue-100" : ""}`}
            >
              {item.icon}
            </div>
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
