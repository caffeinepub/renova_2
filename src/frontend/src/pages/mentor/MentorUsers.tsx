import { Settings } from "lucide-react";
import { useState } from "react";
import { Switch } from "../../components/ui/switch";

const SAMPLE_USERS = [
  {
    id: "user-1",
    name: "Emma",
    role: "Kid",
    joined: "Dec 1",
    features: { chat: true, community: true, activities: true },
  },
  {
    id: "user-2",
    name: "Jake",
    role: "Kid",
    joined: "Dec 3",
    features: { chat: true, community: false, activities: true },
  },
  {
    id: "user-3",
    name: "Anonymous Parent A",
    role: "Parent",
    joined: "Nov 28",
    features: { chat: true, community: true, activities: false },
  },
  {
    id: "user-4",
    name: "Anonymous Parent B",
    role: "Parent",
    joined: "Dec 5",
    features: { chat: true, community: true, activities: false },
  },
];

export default function MentorUsers() {
  const [users, setUsers] = useState(SAMPLE_USERS);
  const [expandedUser, setExpandedUser] = useState<string | null>(null);

  const toggleFeature = (userId: string, feature: string, enabled: boolean) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, features: { ...u.features, [feature]: enabled } }
          : u,
      ),
    );
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
        <p className="text-gray-500 text-sm">
          Manage all users and their feature permissions.
        </p>
      </div>

      <div className="space-y-3" data-ocid="mentor.users.list">
        {users.map((user, i) => (
          <div
            key={user.id}
            data-ocid={`mentor.users.item.${i + 1}`}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white ${
                    user.role === "Kid"
                      ? "bg-blue-400"
                      : user.role === "Parent"
                        ? "bg-pink-400"
                        : "bg-violet-400"
                  }`}
                >
                  {user.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-700">{user.name}</p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        user.role === "Kid"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-pink-100 text-pink-700"
                      }`}
                    >
                      {user.role}
                    </span>
                    <span className="text-xs text-gray-400">
                      Joined {user.joined}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                data-ocid={`mentor.users.settings.button.${i + 1}`}
                onClick={() =>
                  setExpandedUser(expandedUser === user.id ? null : user.id)
                }
                className="w-8 h-8 rounded-lg bg-violet-50 text-violet-500 flex items-center justify-center hover:bg-violet-100 transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {expandedUser === user.id && (
              <div className="border-t border-gray-100 p-4 bg-gray-50">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">
                  Feature Permissions
                </p>
                <div className="space-y-2">
                  {Object.entries(user.features).map(([feature, enabled]) => (
                    <div
                      key={feature}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-700 capitalize">
                        {feature}
                      </span>
                      <Switch
                        data-ocid={`mentor.users.${feature}.switch.${i + 1}`}
                        checked={enabled}
                        onCheckedChange={(val) =>
                          toggleFeature(user.id, feature, val)
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
