import { useQuery } from "@tanstack/react-query";
import { Clock, Eye, Shield } from "lucide-react";
import { useActor } from "../../hooks/useActor";

const SAMPLE_ACTIVITY = [
  {
    kid: "Emma",
    type: "Drawing",
    content: "Completed a colorful landscape drawing during art session",
    time: "Today, 3:00 PM",
  },
  {
    kid: "Emma",
    type: "Writing",
    content: "Wrote a short story about a magical forest adventure",
    time: "Today, 1:30 PM",
  },
  {
    kid: "Emma",
    type: "Games",
    content: "Played educational math puzzle for 20 minutes",
    time: "Yesterday, 4:00 PM",
  },
];

export default function ParentActivityMonitor() {
  const { actor } = useActor();

  useQuery({
    queryKey: ["activityData"],
    queryFn: async () => {
      if (!actor) return [];
      const data = await actor.getActivityData();
      return data.filter((d) => d.sharedWithParent);
    },
    enabled: !!actor,
  });

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Activity Monitor</h2>
        <p className="text-gray-500 text-sm">
          All activity data has been reviewed and approved by your child's
          mentor.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
        <Shield className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-blue-700">
            Mentor-Filtered Content
          </p>
          <p className="text-xs text-blue-600">
            All activity reports are first reviewed by your assigned mentor
            before being shared with you. Your child's privacy and safety is our
            priority.
          </p>
        </div>
      </div>

      <div className="space-y-3" data-ocid="parent.monitor.list">
        {SAMPLE_ACTIVITY.map((activity) => (
          <div
            key={activity.time}
            data-ocid="parent.monitor.item.1"
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {activity.kid[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-semibold text-gray-700 text-sm">
                      {activity.kid}
                    </p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-teal-100 text-teal-700">
                      {activity.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{activity.content}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" /> {activity.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-green-600">
                <Eye className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
