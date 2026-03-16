import {
  Clock,
  Dumbbell,
  Film,
  Gamepad2,
  Music,
  Play,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";

type ActivityTab = "dance" | "games" | "singing" | "movies";

const ACTIVITIES: Record<
  ActivityTab,
  {
    title: string;
    time: string;
    host: string;
    participants: number;
    emoji: string;
  }[]
> = {
  dance: [
    {
      title: "Hip Hop Basics",
      time: "Today 3:00 PM",
      host: "Ms. Rivera",
      participants: 8,
      emoji: "🕺",
    },
    {
      title: "Ballet for Beginners",
      time: "Tomorrow 4:00 PM",
      host: "Ms. Chen",
      participants: 6,
      emoji: "🩰",
    },
    {
      title: "Zumba Kids",
      time: "Dec 20, 5:00 PM",
      host: "Mr. Johnson",
      participants: 12,
      emoji: "💥",
    },
  ],
  games: [
    {
      title: "Math Puzzle Challenge",
      time: "Today 2:00 PM",
      host: "Mr. Patel",
      participants: 15,
      emoji: "🧮",
    },
    {
      title: "Trivia Quest",
      time: "Today 4:30 PM",
      host: "Ms. Thompson",
      participants: 10,
      emoji: "🌟",
    },
    {
      title: "Creative Lego Build",
      time: "Tomorrow 3:00 PM",
      host: "Mr. Lee",
      participants: 8,
      emoji: "🧩",
    },
  ],
  singing: [
    {
      title: "Pop Songs Workshop",
      time: "Today 3:30 PM",
      host: "Ms. Aria",
      participants: 7,
      emoji: "🎤",
    },
    {
      title: "Kids Choir Practice",
      time: "Tomorrow 2:00 PM",
      host: "Mr. David",
      participants: 20,
      emoji: "🎶",
    },
    {
      title: "Songwriting for Kids",
      time: "Dec 21, 4:00 PM",
      host: "Ms. Kay",
      participants: 5,
      emoji: "✏️",
    },
  ],
  movies: [
    {
      title: "Animation Movie Club",
      time: "Today 5:00 PM",
      host: "Ms. Park",
      participants: 18,
      emoji: "🎬",
    },
    {
      title: "Short Film Festival",
      time: "Tomorrow 3:30 PM",
      host: "Mr. Wilson",
      participants: 12,
      emoji: "📹",
    },
    {
      title: "Movie Discussion Circle",
      time: "Dec 22, 4:00 PM",
      host: "Ms. Nora",
      participants: 9,
      emoji: "🎥",
    },
  ],
};

const TABS: {
  id: ActivityTab;
  label: string;
  icon: React.ReactNode;
  color: string;
}[] = [
  {
    id: "dance",
    label: "Dance",
    icon: <Dumbbell className="w-4 h-4" />,
    color: "bg-pink-500",
  },
  {
    id: "games",
    label: "Games",
    icon: <Gamepad2 className="w-4 h-4" />,
    color: "bg-blue-500",
  },
  {
    id: "singing",
    label: "Singing",
    icon: <Music className="w-4 h-4" />,
    color: "bg-violet-500",
  },
  {
    id: "movies",
    label: "Movies",
    icon: <Film className="w-4 h-4" />,
    color: "bg-amber-500",
  },
];

export default function KidsActivities() {
  const [activeTab, setActiveTab] = useState<ActivityTab>("dance");

  return (
    <div className="p-5 max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-1">Activities 🎉</h2>
      <p className="text-sm text-gray-500 mb-4">Pick something fun to join!</p>

      <div
        className="flex gap-2 mb-5 overflow-x-auto pb-1"
        data-ocid="kids.activities.tabs"
      >
        {TABS.map((t) => (
          <button
            type="button"
            key={t.id}
            data-ocid={`kids.activities.${t.id}.tab`}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === t.id
                ? `${t.color} text-white shadow-md`
                : "bg-white text-gray-500 border border-gray-200 hover:border-blue-200"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      <div className="space-y-3" data-ocid="kids.activities.list">
        {ACTIVITIES[activeTab].map((act) => (
          <div
            key={act.title}
            data-ocid="kids.activities.item.1"
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">{act.emoji}</span>
                  <h3 className="font-bold text-gray-700">{act.title}</h3>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {act.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {act.participants} kids
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Hosted by {act.host}
                </p>
              </div>
              <Button
                data-ocid="kids.activities.join.button.1"
                className="rounded-xl text-xs bg-gradient-to-r from-blue-500 to-cyan-500 border-0 gap-1 flex-shrink-0"
                size="sm"
              >
                <Play className="w-3 h-3" /> Join!
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
