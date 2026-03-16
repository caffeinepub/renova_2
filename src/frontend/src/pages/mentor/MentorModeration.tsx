import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Shield, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { useActor } from "../../hooks/useActor";

const SAMPLE_POSTS = [
  {
    postId: 1n,
    author: "Anonymous Parent",
    content: "Anyone else struggling with getting their teenager to open up?",
    time: "2h ago",
    flagged: false,
  },
  {
    postId: 2n,
    author: "Kid - Alex",
    content: "I dont like going to the sessions anymore they are boring",
    time: "3h ago",
    flagged: true,
  },
  {
    postId: 3n,
    author: "Anonymous Parent",
    content: "What are some good ways to handle screen time?",
    time: "5h ago",
    flagged: false,
  },
  {
    postId: 4n,
    author: "Kid - Mia",
    content: "Can we have more singing sessions please!",
    time: "1d ago",
    flagged: false,
  },
];

export default function MentorModeration() {
  const { actor } = useActor();
  const _queryClient = useQueryClient();
  const [posts, setPosts] = useState(SAMPLE_POSTS);

  const deleteMutation = useMutation({
    mutationFn: async (postId: bigint) => {
      if (!actor) throw new Error();
      await actor.deleteForumPost(postId);
    },
    onSuccess: (_, postId) =>
      setPosts((prev) => prev.filter((p) => p.postId !== postId)),
  });

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Content Moderation</h2>
        <p className="text-gray-500 text-sm">
          Review and moderate forum posts from parents and kids.
        </p>
      </div>

      <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 mb-6 flex items-start gap-3">
        <Shield className="w-5 h-5 text-violet-500 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-violet-700">
          You have admin-level access to moderate all community content. Posts
          removed here cannot be recovered.
        </p>
      </div>

      <div className="space-y-3" data-ocid="mentor.moderation.list">
        {posts.map((post, i) => (
          <div
            key={String(post.postId)}
            data-ocid={`mentor.moderation.item.${i + 1}`}
            className={`bg-white rounded-2xl p-4 border shadow-sm ${
              post.flagged ? "border-amber-200" : "border-gray-100"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-gray-700 text-sm">
                    {post.author}
                  </p>
                  {post.flagged && (
                    <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      <AlertTriangle className="w-3 h-3" /> Flagged
                    </span>
                  )}
                  <span className="text-xs text-gray-400">{post.time}</span>
                </div>
                <p className="text-gray-600 text-sm">{post.content}</p>
              </div>
              <Button
                data-ocid={`mentor.moderation.delete.button.${i + 1}`}
                variant="ghost"
                size="sm"
                onClick={() => deleteMutation.mutate(post.postId)}
                disabled={deleteMutation.isPending}
                className="text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl flex-shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
