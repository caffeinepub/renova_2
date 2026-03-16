import { useMutation } from "@tanstack/react-query";
import { Calendar, CheckCircle, Plus, Users, XCircle } from "lucide-react";
import { useState } from "react";
import { ActivityType, BookingStatus } from "../../backend";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { useActor } from "../../hooks/useActor";

const SAMPLE_SESSIONS = [
  {
    id: 1,
    title: "Hip Hop Basics",
    type: "Dance",
    date: "Today 3:00 PM",
    participants: 8,
    maxP: 12,
    status: "active",
  },
  {
    id: 2,
    title: "Math Puzzle Challenge",
    type: "Games",
    date: "Today 2:00 PM",
    participants: 15,
    maxP: 15,
    status: "active",
  },
  {
    id: 3,
    title: "Pop Songs Workshop",
    type: "Singing",
    date: "Tomorrow 3:30 PM",
    participants: 7,
    maxP: 10,
    status: "pending",
  },
  {
    id: 4,
    title: "Animation Movie Club",
    type: "Movies",
    date: "Today 5:00 PM",
    participants: 18,
    maxP: 20,
    status: "active",
  },
];

const PENDING_BOOKINGS = [
  {
    id: 1n,
    parent: "Anonymous Parent",
    session: "Emotional Intelligence in Children",
    requested: "2h ago",
  },
  {
    id: 2n,
    parent: "Anonymous Parent 2",
    session: "Building Resilience in Kids",
    requested: "5h ago",
  },
];

export default function MentorSessions() {
  const { actor } = useActor();
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [activityType, setActivityType] = useState<ActivityType>(
    ActivityType.dance,
  );

  const createMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error();
      const scheduledAt = BigInt(Date.now() + 86400000) * 1000000n;
      await actor.createActivitySession(
        activityType,
        title,
        description,
        scheduledAt,
        20n,
      );
    },
    onSuccess: () => {
      setShowCreate(false);
      setTitle("");
      setDescription("");
    },
  });

  const updateBookingMutation = useMutation({
    mutationFn: async ({
      id,
      status,
    }: { id: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error();
      await actor.updateBookingStatus(id, status);
    },
  });

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Session Management
          </h2>
          <p className="text-gray-500 text-sm">
            Create and manage activity sessions and bookings.
          </p>
        </div>
        <Button
          data-ocid="mentor.sessions.create.button"
          onClick={() => setShowCreate(true)}
          className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 border-0 gap-2"
        >
          <Plus className="w-4 h-4" /> New Session
        </Button>
      </div>

      {showCreate && (
        <div className="bg-white rounded-2xl p-5 border border-violet-100 shadow-sm mb-6">
          <h3 className="font-bold text-gray-700 mb-4">Create New Session</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="col-span-2">
              <Label className="text-sm mb-1 block" htmlFor="session-title">
                Title
              </Label>
              <Input
                id="session-title"
                data-ocid="mentor.sessions.title.input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl border-violet-200"
                placeholder="Session title"
              />
            </div>
            <div className="col-span-2">
              <Label className="text-sm mb-1 block" htmlFor="session-desc">
                Description
              </Label>
              <Input
                id="session-desc"
                data-ocid="mentor.sessions.description.input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="rounded-xl border-violet-200"
                placeholder="Session description"
              />
            </div>
            <div className="col-span-2">
              <p className="text-sm mb-1 font-medium">Activity Type</p>
              <div className="flex gap-2">
                {Object.values(ActivityType).map((t) => (
                  <button
                    type="button"
                    key={t}
                    data-ocid={`mentor.sessions.type.${t}.radio`}
                    onClick={() => setActivityType(t)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                      activityType === t
                        ? "bg-violet-500 text-white"
                        : "bg-gray-100 text-gray-500 hover:bg-violet-50"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button
              data-ocid="mentor.sessions.cancel.button"
              variant="outline"
              className="rounded-xl"
              onClick={() => setShowCreate(false)}
            >
              Cancel
            </Button>
            <Button
              data-ocid="mentor.sessions.submit_button"
              onClick={() => createMutation.mutate()}
              disabled={!title || createMutation.isPending}
              className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 border-0"
            >
              {createMutation.isPending ? "Creating..." : "Create Session"}
            </Button>
          </div>
        </div>
      )}

      <div className="mb-6">
        <h3 className="font-bold text-gray-700 mb-3">
          Pending Booking Requests
        </h3>
        <div className="space-y-2">
          {PENDING_BOOKINGS.map((b, i) => (
            <div
              key={String(b.id)}
              data-ocid={`mentor.bookings.item.${i + 1}`}
              className="bg-white rounded-xl p-4 border border-amber-100 flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-semibold text-gray-700 text-sm">
                  {b.session}
                </p>
                <p className="text-xs text-gray-400">
                  {b.parent} · {b.requested}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  data-ocid={`mentor.bookings.confirm.button.${i + 1}`}
                  size="sm"
                  onClick={() =>
                    updateBookingMutation.mutate({
                      id: b.id,
                      status: BookingStatus.confirmed,
                    })
                  }
                  className="rounded-lg text-xs bg-green-500 border-0 gap-1"
                >
                  <CheckCircle className="w-3 h-3" /> Confirm
                </Button>
                <Button
                  data-ocid={`mentor.bookings.cancel.button.${i + 1}`}
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    updateBookingMutation.mutate({
                      id: b.id,
                      status: BookingStatus.cancelled,
                    })
                  }
                  className="rounded-lg text-xs text-red-500 border-red-200 gap-1"
                >
                  <XCircle className="w-3 h-3" /> Decline
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h3 className="font-bold text-gray-700 mb-3">Active Sessions</h3>
      <div className="space-y-3" data-ocid="mentor.sessions.list">
        {SAMPLE_SESSIONS.map((session, i) => (
          <div
            key={session.id}
            data-ocid={`mentor.sessions.item.${i + 1}`}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-700">
                    {session.title}
                  </h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 text-violet-700">
                    {session.type}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${session.status === "active" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}
                  >
                    {session.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {session.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {session.participants}/
                    {session.maxP}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
