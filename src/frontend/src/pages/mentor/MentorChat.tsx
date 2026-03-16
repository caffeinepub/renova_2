import { Phone, Send, Video } from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

const CONTACTS = [
  {
    id: "1",
    name: "Emma (Kid)",
    role: "Kid",
    avatar: "E",
    color: "bg-blue-400",
  },
  {
    id: "2",
    name: "Anonymous Parent",
    role: "Parent",
    avatar: "P",
    color: "bg-pink-400",
  },
  {
    id: "3",
    name: "Jake (Kid)",
    role: "Kid",
    avatar: "J",
    color: "bg-cyan-400",
  },
  {
    id: "4",
    name: "Anonymous Parent 2",
    role: "Parent",
    avatar: "P",
    color: "bg-rose-400",
  },
];

const INITIAL_MSGS = [
  {
    id: "1",
    from: "them",
    text: "Hi Ms. Sarah! I finished my drawing today!",
    time: "10:00 AM",
  },
  {
    id: "2",
    from: "me",
    text: "That's wonderful, Emma! Can you share it with me?",
    time: "10:02 AM",
  },
  {
    id: "3",
    from: "them",
    text: "Yes! I drew a rainbow with all my friends.",
    time: "10:03 AM",
  },
  {
    id: "4",
    from: "me",
    text: "Beautiful! I'll share it with your parents after reviewing.",
    time: "10:05 AM",
  },
];

export default function MentorChat({
  profile: _profile,
}: { profile: UserProfile }) {
  const [messages, setMessages] = useState(INITIAL_MSGS);
  const [message, setMessage] = useState("");
  const [active, setActive] = useState(CONTACTS[0]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([
      ...messages,
      {
        id: String(Date.now()),
        from: "me",
        text: message,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
    setMessage("");
  };

  return (
    <div className="h-screen flex">
      <div className="w-64 bg-white border-r border-violet-100 flex flex-col">
        <div className="p-4 border-b border-violet-50">
          <h2 className="font-bold text-gray-800">Messages</h2>
        </div>
        {CONTACTS.map((c) => (
          <button
            type="button"
            key={c.id}
            data-ocid={`mentor.chat.contact.item.${c.id}`}
            onClick={() => setActive(c)}
            className={`p-4 flex items-center gap-3 text-left hover:bg-violet-50 transition-colors border-b border-gray-50 ${active.id === c.id ? "bg-violet-50" : ""}`}
          >
            <div
              className={`w-10 h-10 rounded-full ${c.color} flex items-center justify-center text-white font-bold text-sm`}
            >
              {c.avatar}
            </div>
            <div>
              <p className="font-semibold text-gray-700 text-sm">{c.name}</p>
              <p className="text-xs text-gray-400">{c.role}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="p-4 bg-white border-b border-violet-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full ${active.color} flex items-center justify-center text-white font-bold`}
            >
              {active.avatar}
            </div>
            <div>
              <p className="font-semibold text-gray-700">{active.name}</p>
              <p className="text-xs text-gray-400">{active.role}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              data-ocid="mentor.chat.call.button"
              className="w-9 h-9 rounded-full bg-violet-50 text-violet-500 flex items-center justify-center hover:bg-violet-100"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-ocid="mentor.chat.video.button"
              className="w-9 h-9 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 space-y-3"
          data-ocid="mentor.chat.panel"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.from === "me"
                    ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-br-sm"
                    : "bg-white text-gray-700 border border-gray-100 shadow-sm rounded-bl-sm"
                }`}
              >
                <p>{msg.text}</p>
                <p
                  className={`text-xs mt-0.5 ${msg.from === "me" ? "text-violet-200" : "text-gray-400"}`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-violet-100 flex gap-2">
          <Input
            data-ocid="mentor.chat.message.input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="rounded-xl border-violet-200 flex-1"
          />
          <Button
            data-ocid="mentor.chat.send.button"
            onClick={handleSend}
            className="rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 border-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
