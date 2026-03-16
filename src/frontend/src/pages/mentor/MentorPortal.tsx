import {
  Calendar,
  Eye,
  Home,
  LogOut,
  MessageCircle,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import MentorActivityReview from "./MentorActivityReview";
import MentorChat from "./MentorChat";
import MentorDashboard from "./MentorDashboard";
import MentorModeration from "./MentorModeration";
import MentorSessions from "./MentorSessions";
import MentorUsers from "./MentorUsers";

type MentorTab =
  | "dashboard"
  | "chat"
  | "activity"
  | "sessions"
  | "moderation"
  | "users";

export default function MentorPortal({ profile }: { profile: UserProfile }) {
  const [tab, setTab] = useState<MentorTab>("dashboard");
  const { clear } = useInternetIdentity();

  const navItems: { id: MentorTab; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <Home className="w-5 h-5" /> },
    {
      id: "chat",
      label: "Messages",
      icon: <MessageCircle className="w-5 h-5" />,
    },
    {
      id: "activity",
      label: "Activity Review",
      icon: <Eye className="w-5 h-5" />,
    },
    {
      id: "sessions",
      label: "Sessions",
      icon: <Calendar className="w-5 h-5" />,
    },
    {
      id: "moderation",
      label: "Moderation",
      icon: <Shield className="w-5 h-5" />,
    },
    { id: "users", label: "Users", icon: <Users className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex">
      <aside className="w-64 bg-white border-r border-violet-100 flex flex-col shadow-sm hidden md:flex">
        <div className="p-6 border-b border-violet-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
              Renova
            </span>
          </div>
          <div className="bg-violet-50 rounded-xl p-3">
            <p className="text-xs text-violet-400 uppercase tracking-wide font-semibold mb-0.5">
              Mentor Portal
            </p>
            <p className="font-bold text-gray-700">{profile.username}</p>
            <span className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full font-semibold">
              Admin Access
            </span>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`mentor.nav.${item.id}.link`}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                tab === item.id
                  ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md"
                  : "text-gray-500 hover:bg-violet-50 hover:text-violet-600"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-violet-100">
          <button
            type="button"
            data-ocid="mentor.logout.button"
            onClick={clear}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-violet-100 flex md:hidden z-50 overflow-x-auto">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.id}
            data-ocid={`mentor.mobile.nav.${item.id}.link`}
            onClick={() => setTab(item.id)}
            className={`flex-shrink-0 flex flex-col items-center py-2 px-3 text-xs gap-1 transition-colors ${
              tab === item.id ? "text-violet-600" : "text-gray-400"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      <main className="flex-1 overflow-auto pb-16 md:pb-0">
        {tab === "dashboard" && <MentorDashboard profile={profile} />}
        {tab === "chat" && <MentorChat profile={profile} />}
        {tab === "activity" && <MentorActivityReview />}
        {tab === "sessions" && <MentorSessions />}
        {tab === "moderation" && <MentorModeration />}
        {tab === "users" && <MentorUsers />}
      </main>
    </div>
  );
}
