import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CheckCircle, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Switch } from "../../components/ui/switch";
import { useActor } from "../../hooks/useActor";

const SAMPLE_DATA = [
  {
    id: 1n,
    kid: "Emma",
    type: "Drawing",
    content: "Completed a landscape drawing",
    reviewed: false,
    sharedWithParent: false,
    time: "Today, 3:00 PM",
  },
  {
    id: 2n,
    kid: "Emma",
    type: "Writing",
    content:
      "Wrote a story about a forest adventure - content is age-appropriate and positive",
    reviewed: false,
    sharedWithParent: false,
    time: "Today, 1:30 PM",
  },
  {
    id: 3n,
    kid: "Jake",
    type: "Games",
    content: "Played math puzzle for 20 minutes, achieved high score",
    reviewed: true,
    sharedWithParent: true,
    time: "Yesterday, 4:00 PM",
  },
  {
    id: 4n,
    kid: "Sophia",
    type: "Quiz",
    content: "Completed science quiz with 90% score",
    reviewed: true,
    sharedWithParent: false,
    time: "Yesterday, 2:00 PM",
  },
];

export default function MentorActivityReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [localData, setLocalData] = useState(SAMPLE_DATA);

  const reviewMutation = useMutation({
    mutationFn: async ({ id, share }: { id: bigint; share: boolean }) => {
      if (!actor) throw new Error("Not connected");
      await actor.reviewActivityData(id, share);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["activityData"] }),
  });

  const toggleShare = (id: bigint, share: boolean) => {
    setLocalData((prev) =>
      prev.map((d) =>
        d.id === id ? { ...d, sharedWithParent: share, reviewed: true } : d,
      ),
    );
    reviewMutation.mutate({ id, share });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Activity Data Review
        </h2>
        <p className="text-gray-500 text-sm">
          Review kids' activity data and decide what to share with parents.
        </p>
      </div>

      <div className="space-y-3" data-ocid="mentor.activity.list">
        {localData.map((item, i) => (
          <div
            key={String(item.id)}
            data-ocid={`mentor.activity.item.${i + 1}`}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                  {item.kid[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold text-gray-700">{item.kid}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                      {item.type}
                    </span>
                    {item.reviewed && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Reviewed
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{item.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-2 flex-shrink-0 ml-4">
                <span className="text-xs text-gray-500">Share with parent</span>
                <Switch
                  data-ocid={`mentor.activity.share.switch.${i + 1}`}
                  checked={item.sharedWithParent}
                  onCheckedChange={(checked) => toggleShare(item.id, checked)}
                />
                {item.sharedWithParent ? (
                  <Eye className="w-4 h-4 text-green-500" />
                ) : (
                  <EyeOff className="w-4 h-4 text-gray-300" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
