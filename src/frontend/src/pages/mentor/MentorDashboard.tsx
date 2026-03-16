import {
  AlertCircle,
  Calendar,
  Eye,
  MessageCircle,
  TrendingUp,
  Users,
} from "lucide-react";
import type { UserProfile } from "../../backend";

export default function MentorDashboard({ profile }: { profile: UserProfile }) {
  const stats = [
    {
      label: "Total Users",
      value: "124",
      icon: <Users className="w-5 h-5" />,
      color: "text-violet-500 bg-violet-50",
      change: "+12 this week",
    },
    {
      label: "Active Sessions",
      value: "8",
      icon: <Calendar className="w-5 h-5" />,
      color: "text-blue-500 bg-blue-50",
      change: "3 today",
    },
    {
      label: "Pending Reviews",
      value: "15",
      icon: <Eye className="w-5 h-5" />,
      color: "text-amber-500 bg-amber-50",
      change: "Needs attention",
    },
    {
      label: "Messages",
      value: "47",
      icon: <MessageCircle className="w-5 h-5" />,
      color: "text-pink-500 bg-pink-50",
      change: "5 unread",
    },
  ];

  const recentActivity = [
    {
      id: "1",
      text: "New activity data from Emma needs review",
      time: "5 min ago",
      urgent: true,
    },
    {
      id: "2",
      text: "Parent requested session: Emotional Intelligence",
      time: "15 min ago",
      urgent: false,
    },
    {
      id: "3",
      text: "New forum post flagged for moderation",
      time: "1h ago",
      urgent: false,
    },
    {
      id: "4",
      text: "New parent registered: Anonymous123",
      time: "2h ago",
      urgent: false,
    },
    {
      id: "5",
      text: "Dance session completed - 12 kids attended",
      time: "3h ago",
      urgent: false,
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Mentor Dashboard</h1>
        <p className="text-gray-500 mt-1">
          Welcome back, {profile.username}. Here's what needs your attention.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 ${stat.color}`}
            >
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            <p className="text-xs text-gray-400">{stat.label}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.change}</p>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-violet-500" />
          <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
        </div>
        <div className="space-y-2" data-ocid="mentor.dashboard.activity.list">
          {recentActivity.map((item, i) => (
            <div
              key={item.id}
              data-ocid={`mentor.dashboard.activity.item.${i + 1}`}
              className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center gap-3"
            >
              {item.urgent && (
                <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
              )}
              {!item.urgent && (
                <div className="w-2 h-2 rounded-full bg-gray-300 flex-shrink-0" />
              )}
              <p className="text-sm text-gray-700 flex-1">{item.text}</p>
              <span className="text-xs text-gray-400 flex-shrink-0">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
