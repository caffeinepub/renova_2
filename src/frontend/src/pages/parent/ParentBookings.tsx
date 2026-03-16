import { useMutation } from "@tanstack/react-query";
import { Calendar, CheckCircle, Clock, User } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { useActor } from "../../hooks/useActor";

const AVAILABLE_SESSIONS = [
  {
    id: 1n,
    mentor: "Dr. Sarah Chen",
    topic: "Emotional Intelligence in Children",
    date: "Dec 18, 2024",
    time: "10:00 AM",
    duration: "45 min",
    slots: 3,
    avatar: "SC",
  },
  {
    id: 2n,
    mentor: "Marcus Thompson",
    topic: "Navigating Teen Relationships",
    date: "Dec 19, 2024",
    time: "2:00 PM",
    duration: "60 min",
    slots: 5,
    avatar: "MT",
  },
  {
    id: 3n,
    mentor: "Dr. Aisha Patel",
    topic: "Building Resilience in Kids",
    date: "Dec 20, 2024",
    time: "11:00 AM",
    duration: "45 min",
    slots: 2,
    avatar: "AP",
  },
  {
    id: 4n,
    mentor: "James Rivera",
    topic: "Screen Time & Digital Wellness",
    date: "Dec 21, 2024",
    time: "3:00 PM",
    duration: "30 min",
    slots: 8,
    avatar: "JR",
  },
];

export default function ParentBookings() {
  const { actor } = useActor();
  const [booked, setBooked] = useState<Set<bigint>>(new Set());

  const bookMutation = useMutation({
    mutationFn: async (sessionId: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.createBooking(sessionId);
    },
    onSuccess: (_, sessionId) =>
      setBooked((prev) => new Set([...prev, sessionId])),
  });

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Book a Session</h2>
        <p className="text-gray-500 text-sm">
          Schedule one-on-one guidance sessions with our expert mentors.
        </p>
      </div>

      <div className="space-y-4" data-ocid="parent.bookings.list">
        {AVAILABLE_SESSIONS.map((session, i) => (
          <div
            key={String(session.id)}
            data-ocid={`parent.bookings.item.${i + 1}`}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                  {session.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{session.topic}</h3>
                  <p className="text-sm text-violet-600 font-medium">
                    {session.mentor}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {session.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {session.time} ·{" "}
                      {session.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" /> {session.slots} spots left
                    </span>
                  </div>
                </div>
              </div>
              {booked.has(session.id) ? (
                <div
                  className="flex items-center gap-1 text-green-600 text-sm font-semibold"
                  data-ocid={`parent.bookings.confirmed.${i + 1}`}
                >
                  <CheckCircle className="w-4 h-4" /> Booked
                </div>
              ) : (
                <Button
                  data-ocid={`parent.bookings.book.button.${i + 1}`}
                  onClick={() => bookMutation.mutate(session.id)}
                  disabled={bookMutation.isPending}
                  className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 border-0 text-sm"
                >
                  Book Now
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
