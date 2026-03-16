import { Heart, MessageCircle } from "lucide-react";

const SAMPLE_POSTS = [
  {
    id: "1",
    author: "Alex",
    avatar: "A",
    color: "bg-blue-400",
    content: "Just finished my drawing challenge! It was so fun 🎨",
    time: "10 min ago",
    likes: 5,
  },
  {
    id: "2",
    author: "Mia",
    avatar: "M",
    color: "bg-pink-400",
    content: "Who wants to join the singing session tomorrow? 🎤",
    time: "25 min ago",
    likes: 8,
  },
  {
    id: "3",
    author: "Jake",
    avatar: "J",
    color: "bg-cyan-400",
    content: "Beat level 15 in the math puzzle game today! 🎉",
    time: "1h ago",
    likes: 12,
  },
  {
    id: "4",
    author: "Sophie",
    avatar: "S",
    color: "bg-violet-400",
    content:
      "The movie we watched in movie club was amazing! I want to watch it again.",
    time: "2h ago",
    likes: 7,
  },
];

export default function KidsCommunity() {
  return (
    <div className="p-5 max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-1">Friends Space 👫</h2>
      <p className="text-sm text-gray-500 mb-5">
        Connect and share with other kids in the community!
      </p>

      <div className="space-y-4" data-ocid="kids.community.list">
        {SAMPLE_POSTS.map((post, i) => (
          <div
            key={post.id}
            data-ocid={`kids.community.item.${i + 1}`}
            className="bg-white rounded-2xl p-4 border border-blue-100 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`w-9 h-9 rounded-full ${post.color} flex items-center justify-center text-white font-bold text-sm`}
              >
                {post.avatar}
              </div>
              <div>
                <p className="font-bold text-gray-700 text-sm">{post.author}</p>
                <p className="text-xs text-gray-400">{post.time}</p>
              </div>
            </div>
            <p className="text-gray-700 text-sm mb-3">{post.content}</p>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <button
                type="button"
                className="flex items-center gap-1 hover:text-pink-500 transition-colors"
              >
                <Heart className="w-4 h-4" /> {post.likes}
              </button>
              <button
                type="button"
                className="flex items-center gap-1 hover:text-blue-500 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
