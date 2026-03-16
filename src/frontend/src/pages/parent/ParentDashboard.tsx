import { BookOpen, Lightbulb, Star, TrendingUp, Users } from "lucide-react";
import type { UserProfile } from "../../backend";

const tips = [
  {
    title: "Active Listening",
    desc: "Give your child your full attention. Put down your phone, make eye contact, and truly hear what they are saying.",
    tag: "Communication",
    color: "text-pink-600 bg-pink-50",
  },
  {
    title: "Consistent Routines",
    desc: "Children thrive with predictable schedules. Regular meal times, bedtimes, and activities provide security and stability.",
    tag: "Structure",
    color: "text-blue-600 bg-blue-50",
  },
  {
    title: "Praise Effort, Not Results",
    desc: "Focus on the process, not the outcome. This builds resilience and a growth mindset in your child.",
    tag: "Mindset",
    color: "text-violet-600 bg-violet-50",
  },
  {
    title: "Set Clear Boundaries",
    desc: "Consistent, loving boundaries help children feel safe and understand expectations.",
    tag: "Discipline",
    color: "text-rose-600 bg-rose-50",
  },
  {
    title: "Quality Time Daily",
    desc: "Even 15-20 minutes of focused, undivided attention each day strengthens your bond significantly.",
    tag: "Connection",
    color: "text-teal-600 bg-teal-50",
  },
  {
    title: "Model What You Want",
    desc: "Children learn most by watching you. Demonstrate the behaviors, values, and attitudes you want them to adopt.",
    tag: "Modeling",
    color: "text-orange-600 bg-orange-50",
  },
];

export default function ParentDashboard({ profile }: { profile: UserProfile }) {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Good morning, {profile.username}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here are some resources to support your parenting journey.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          {
            label: "Sessions Booked",
            value: "3",
            icon: <Star className="w-5 h-5" />,
            color: "text-pink-500 bg-pink-50",
          },
          {
            label: "Tips Read",
            value: "12",
            icon: <BookOpen className="w-5 h-5" />,
            color: "text-blue-500 bg-blue-50",
          },
          {
            label: "Community Posts",
            value: "5",
            icon: <Users className="w-5 h-5" />,
            color: "text-violet-500 bg-violet-50",
          },
          {
            label: "Progress Score",
            value: "87%",
            icon: <TrendingUp className="w-5 h-5" />,
            color: "text-teal-500 bg-teal-50",
          },
        ].map((stat) => (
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
          </div>
        ))}
      </div>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-pink-500" />
          <h2 className="text-lg font-bold text-gray-800">
            Parenting Tips & Resources
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tips.map((tip) => (
            <div
              key={tip.title}
              data-ocid="parent.tip.item.1"
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${tip.color}`}
                    >
                      {tip.tag}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-700 mb-1">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-gray-500">{tip.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
