import { Phone, Send, Video } from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

const SAMPLE_CONVERSATIONS = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    role: "Mentor",
    avatar: "SC",
    messages: [
      {
        id: "1",
        from: "them",
        text: "Hello! How can I help you today?",
        time: "10:00 AM",
      },
      {
        id: "2",
        from: "me",
        text: "Hi Dr. Chen! I'm having some difficulty with my child's sleep schedule.",
        time: "10:02 AM",
      },
      {
        id: "3",
        from: "them",
        text: "That's a common challenge. Let's work through a bedtime routine together. How old is your child?",
        time: "10:03 AM",
      },
      { id: "4", from: "me", text: "She's 7 years old.", time: "10:05 AM" },
      {
        id: "5",
        from: "them",
        text: "Perfect age to establish great habits! I'll send you a customized routine plan.",
        time: "10:06 AM",
      },
    ],
  },
  {
    id: "2",
    name: "Parent (Anonymous)",
    role: "Parent",
    avatar: "P",
    messages: [
      {
        id: "6",
        from: "them",
        text: "Has anyone else had trouble getting their kids to eat vegetables?",
        time: "9:00 AM",
      },
      {
        id: "7",
        from: "me",
        text: "Yes! We tried making it into a game and it helped a lot.",
        time: "9:05 AM",
      },
      {
        id: "8",
        from: "them",
        text: "That's a great idea! What kind of game?",
        time: "9:07 AM",
      },
    ],
  },
];

export default function ParentChat({
  profile: _profile,
}: { profile: UserProfile }) {
  const [activeConv, setActiveConv] = useState(SAMPLE_CONVERSATIONS[0]);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(activeConv.messages);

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
    <div className="h-screen flex flex-col md:flex-row">
      <div className="w-full md:w-72 bg-white border-r border-pink-100 flex flex-col">
        <div className="p-4 border-b border-pink-100">
          <h2 className="font-bold text-gray-800">Messages</h2>
          <p className="text-xs text-gray-400">Chat with mentors and parents</p>
        </div>
        <div className="overflow-y-auto flex-1">
          {SAMPLE_CONVERSATIONS.map((conv) => (
            <button
              type="button"
              key={conv.id}
              data-ocid={`parent.chat.contact.item.${conv.id}`}
              onClick={() => {
                setActiveConv(conv);
                setMessages(conv.messages);
              }}
              className={`w-full p-4 flex items-center gap-3 text-left hover:bg-pink-50 transition-colors border-b border-gray-50 ${activeConv.id === conv.id ? "bg-pink-50" : ""}`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white ${conv.role === "Mentor" ? "bg-violet-400" : "bg-pink-400"}`}
              >
                {conv.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-700 text-sm truncate">
                  {conv.name}
                </p>
                <p className="text-xs text-gray-400">{conv.role}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="p-4 bg-white border-b border-pink-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet-400 flex items-center justify-center text-white font-bold">
              {activeConv.avatar}
            </div>
            <div>
              <p className="font-semibold text-gray-700">{activeConv.name}</p>
              <p className="text-xs text-green-500">Online</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              data-ocid="parent.chat.call.button"
              className="w-9 h-9 rounded-full bg-pink-50 text-pink-500 flex items-center justify-center hover:bg-pink-100 transition-colors"
            >
              <Phone className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-ocid="parent.chat.video.button"
              className="w-9 h-9 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center hover:bg-blue-100 transition-colors"
            >
              <Video className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 space-y-3"
          data-ocid="parent.chat.panel"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.from === "me"
                    ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-sm"
                    : "bg-white text-gray-700 border border-gray-100 shadow-sm rounded-bl-sm"
                }`}
              >
                <p>{msg.text}</p>
                <p
                  className={`text-xs mt-1 ${msg.from === "me" ? "text-pink-100" : "text-gray-400"}`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-pink-100 flex gap-2">
          <Input
            data-ocid="parent.chat.message.input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="rounded-xl border-pink-200 flex-1"
          />
          <Button
            data-ocid="parent.chat.send.button"
            onClick={handleSend}
            className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 border-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
