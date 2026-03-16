import { BookOpen, Heart, Shield, Sparkles, Star, Users } from "lucide-react";
import type { SelectedRole } from "../App";

interface LandingProps {
  onLogin: (role: SelectedRole) => void;
}

export default function Landing({ onLogin }: LandingProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      <header className="px-6 py-5 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-400 to-blue-400 flex items-center justify-center shadow-lg">
            <Heart className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            Renova
          </span>
        </div>
      </header>

      <section className="text-center px-6 py-12 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          Family Guidance Platform
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight">
          Growing Together,{" "}
          <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
            One Family at a Time
          </span>
        </h1>
        <p className="text-lg text-gray-500 mb-10">
          Connect parents, kids, and mentors in a safe, nurturing space for
          guidance, growth, and community.
        </p>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          data-ocid="landing.section"
        >
          <RoleCard
            roleKey="parent"
            title="I'm a Parent"
            description="Get guidance, connect with mentors, and stay informed about your child's journey."
            icon={<Heart className="w-8 h-8" />}
            gradient="from-pink-400 to-rose-500"
            bg="from-pink-50 to-rose-50"
            border="border-pink-200"
            onClick={() => onLogin("parent")}
          />
          <RoleCard
            roleKey="kid"
            title="I'm a Kid"
            description="Play, learn, and connect with friends and mentors in a fun, safe space!"
            icon={<Star className="w-8 h-8" />}
            gradient="from-blue-400 to-cyan-500"
            bg="from-blue-50 to-cyan-50"
            border="border-blue-200"
            onClick={() => onLogin("kid")}
          />
          <RoleCard
            roleKey="mentor"
            title="I'm a Mentor"
            description="Guide families, manage sessions, and make a lasting positive impact."
            icon={<Shield className="w-8 h-8" />}
            gradient="from-violet-400 to-purple-500"
            bg="from-violet-50 to-purple-50"
            border="border-violet-200"
            onClick={() => onLogin("mentor")}
          />
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {[
          {
            icon: <BookOpen className="w-6 h-6 text-pink-500" />,
            title: "Guided Resources",
            desc: "Curated parenting tips and developmental content",
          },
          {
            icon: <Users className="w-6 h-6 text-blue-500" />,
            title: "Safe Community",
            desc: "Anonymous forums and peer connections",
          },
          {
            icon: <Shield className="w-6 h-6 text-violet-500" />,
            title: "Mentor Oversight",
            desc: "Professional mentors moderate all activity",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mx-auto mb-3">
              {f.icon}
            </div>
            <h3 className="font-semibold text-gray-700 mb-1">{f.title}</h3>
            <p className="text-sm text-gray-400">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

function RoleCard({
  roleKey,
  title,
  description,
  icon,
  gradient,
  bg,
  border,
  onClick,
}: {
  roleKey: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  bg: string;
  border: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-ocid={`landing.${roleKey}.primary_button`}
      onClick={onClick}
      className={`group relative bg-gradient-to-br ${bg} ${border} border-2 rounded-2xl p-6 text-left cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-200`}
    >
      <div
        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-4 shadow-md group-hover:shadow-lg transition-shadow`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-700 mb-2">{title}</h3>
      <p className="text-sm text-gray-500">{description}</p>
      <div className="mt-4">
        <span
          className={`text-sm font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
        >
          Get Started →
        </span>
      </div>
    </button>
  );
}
