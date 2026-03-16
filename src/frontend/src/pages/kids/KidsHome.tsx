import { Dumbbell, Film, Gamepad2, Music, Star, Zap } from "lucide-react";
import type { UserProfile } from "../../backend";

export default function KidsHome({ profile }: { profile: UserProfile }) {
  const activities = [
    {
      label: "Dance",
      icon: <Dumbbell className="w-8 h-8" />,
      color: "from-pink-400 to-rose-500",
      bg: "bg-pink-50",
    },
    {
      label: "Games",
      icon: <Gamepad2 className="w-8 h-8" />,
      color: "from-blue-400 to-cyan-500",
      bg: "bg-blue-50",
    },
    {
      label: "Singing",
      icon: <Music className="w-8 h-8" />,
      color: "from-violet-400 to-purple-500",
      bg: "bg-violet-50",
    },
    {
      label: "Movies",
      icon: <Film className="w-8 h-8" />,
      color: "from-amber-400 to-orange-500",
      bg: "bg-amber-50",
    },
  ];

  return (
    <div className="p-5 max-w-md mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-3xl p-6 text-white mb-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-6 -translate-x-6" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
            <span className="text-sm font-semibold text-blue-100">
              Welcome back!
            </span>
          </div>
          <h1 className="text-2xl font-bold">Hey, {profile.username}! 🌟</h1>
          <p className="text-blue-100 text-sm mt-1">
            What do you want to do today?
          </p>
        </div>
      </div>

      {/* Activity Quick Start */}
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-700 mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" /> Today's Activities
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {activities.map((act) => (
            <div
              key={act.label}
              data-ocid={`kids.home.activity.${act.label.toLowerCase()}.card`}
              className={`${act.bg} rounded-2xl p-4 cursor-pointer hover:shadow-md transition-all hover:scale-[1.02] border border-white`}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${act.color} flex items-center justify-center text-white mb-3 shadow-md`}
              >
                {act.icon}
              </div>
              <p className="font-bold text-gray-700">{act.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Challenge */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-4 text-white shadow-md">
        <div className="flex items-center gap-2 mb-1">
          <Star className="w-4 h-4 fill-white" />
          <span className="text-xs font-bold uppercase tracking-wide">
            Daily Challenge
          </span>
        </div>
        <p className="font-bold">Draw your favorite animal! 🎨</p>
        <p className="text-sm text-yellow-100 mt-1">
          Share it with your mentor to earn 50 points!
        </p>
      </div>
    </div>
  );
}
