import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, Plus, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import { UserRole } from "../../backend";
import type { UserProfile } from "../../backend";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { useActor } from "../../hooks/useActor";

const SAMPLE_POSTS = [
  {
    id: 1,
    author: "Anonymous Parent",
    content:
      "Anyone else struggling with getting their teenager to open up? My 14-year-old barely talks anymore.",
    time: "2h ago",
    upvotes: 12,
    downvotes: 0,
    comments: 5,
  },
  {
    id: 2,
    author: "Anonymous Parent",
    content:
      "We started family game night every Friday and it's completely transformed our relationship with our kids. Highly recommend!",
    time: "5h ago",
    upvotes: 28,
    downvotes: 1,
    comments: 8,
  },
  {
    id: 3,
    author: "Anonymous Parent",
    content:
      "What are some good ways to handle screen time? My kids are constantly on their tablets.",
    time: "1d ago",
    upvotes: 17,
    downvotes: 2,
    comments: 12,
  },
  {
    id: 4,
    author: "Anonymous Parent",
    content:
      "Positive update: my shy 8-year-old just made their first best friend at school after we practiced social scenarios at home. So proud!",
    time: "1d ago",
    upvotes: 45,
    downvotes: 0,
    comments: 15,
  },
];

export default function ParentForum({
  profile: _profile,
}: { profile: UserProfile }) {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [newPost, setNewPost] = useState("");
  const [showForm, setShowForm] = useState(false);

  useQuery({
    queryKey: ["forumPosts"],
    queryFn: async () => (actor ? await actor.getForumPosts() : []),
    enabled: !!actor,
  });

  const postMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.createForumPost(newPost, true, UserRole.parent);
    },
    onSuccess: () => {
      setNewPost("");
      setShowForm(false);
      queryClient.invalidateQueries({ queryKey: ["forumPosts"] });
    },
  });

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Community Forum</h2>
          <p className="text-gray-500 text-sm">
            All posts are anonymous. Your identity is protected.
          </p>
        </div>
        <Button
          data-ocid="parent.forum.new_post.button"
          onClick={() => setShowForm(!showForm)}
          className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 border-0 gap-2"
        >
          <Plus className="w-4 h-4" /> Post
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm mb-6">
          <Textarea
            data-ocid="parent.forum.post.textarea"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your thoughts anonymously..."
            className="rounded-xl border-pink-200 mb-3 resize-none"
            rows={3}
          />
          <div className="flex gap-2 justify-end">
            <Button
              data-ocid="parent.forum.cancel.button"
              variant="outline"
              className="rounded-xl"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="parent.forum.submit.button"
              onClick={() => postMutation.mutate()}
              disabled={!newPost.trim() || postMutation.isPending}
              className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 border-0"
            >
              {postMutation.isPending ? "Posting..." : "Post Anonymously"}
            </Button>
          </div>
        </div>
      )}

      <div className="space-y-4" data-ocid="parent.forum.list">
        {SAMPLE_POSTS.map((post, i) => (
          <div
            key={post.id}
            data-ocid={`parent.forum.item.${i + 1}`}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 font-bold text-sm">
                A
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-600">
                  {post.author}
                </p>
                <p className="text-xs text-gray-400">{post.time}</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">{post.content}</p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <button
                type="button"
                className="flex items-center gap-1 hover:text-green-500 transition-colors"
              >
                <ThumbsUp className="w-4 h-4" /> {post.upvotes}
              </button>
              <button
                type="button"
                className="flex items-center gap-1 hover:text-red-500 transition-colors"
              >
                <ThumbsDown className="w-4 h-4" /> {post.downvotes}
              </button>
              <span className="flex items-center gap-1">
                <MessageSquare className="w-4 h-4" /> {post.comments} replies
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
