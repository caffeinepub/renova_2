import { Send, SmilePlus } from "lucide-react";
import { useState } from "react";
import type { UserProfile } from "../../backend";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

const CONTACTS = [
  {
    id: "1",
    name: "Ms. Sarah (Mentor)",
    avatar: "MS",
    color: "bg-violet-400",
    online: true,
  },
  { id: "2", name: "Alex", avatar: "A", color: "bg-blue-400", online: true },
  { id: "3", name: "Mia", avatar: "M", color: "bg-pink-400", online: false },
];

const INITIAL_MESSAGES = [
  {
    id: "1",
    from: "them",
    name: "Ms. Sarah",
    text: "Hi! How are you doing today? 🌟",
    time: "10:00 AM",
  },
  {
    id: "2",
    from: "me",
    text: "I'm great! I finished the drawing challenge!",
    time: "10:02 AM",
  },
  {
    id: "3",
    from: "them",
    name: "Ms. Sarah",
    text: "That's amazing! Can't wait to see it 🎨",
    time: "10:03 AM",
  },
];

export default function KidsChat({
  profile: _profile,
}: { profile: UserProfile }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [message, setMessage] = useState("");
  const [activeContact, setActiveContact] = useState(CONTACTS[0]);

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
    <div className="h-[calc(100vh-10rem)] flex">
      <div className="w-16 md:w-56 bg-white border-r border-blue-100 flex flex-col">
        <div className="p-3 border-b border-blue-50">
          <p className="text-xs text-gray-400 text-center md:text-left font-semibold">
            Chats
          </p>
        </div>
        {CONTACTS.map((c) => (
          <button
            type="button"
            key={c.id}
            data-ocid={`kids.chat.contact.item.${c.id}`}
            onClick={() => setActiveContact(c)}
            className={`p-3 flex items-center gap-3 hover:bg-blue-50 transition-colors ${activeContact.id === c.id ? "bg-blue-50" : ""}`}
          >
            <div className="relative">
              <div
                className={`w-9 h-9 rounded-full ${c.color} flex items-center justify-center text-white font-bold text-sm`}
              >
                {c.avatar}
              </div>
              {c.online && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border-2 border-white" />
              )}
            </div>
            <span className="hidden md:block text-sm font-semibold text-gray-700 truncate">
              {c.name}
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="p-3 bg-white border-b border-blue-100 flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-full ${activeContact.color} flex items-center justify-center text-white font-bold text-sm`}
          >
            {activeContact.avatar}
          </div>
          <p className="font-bold text-gray-700">{activeContact.name}</p>
          {activeContact.online && (
            <span className="text-xs text-green-500">Online</span>
          )}
        </div>

        <div
          className="flex-1 overflow-y-auto p-4 space-y-3"
          data-ocid="kids.chat.panel"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                  msg.from === "me"
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-br-sm"
                    : "bg-white text-gray-700 border border-blue-100 shadow-sm rounded-bl-sm"
                }`}
              >
                <p>{msg.text}</p>
                <p
                  className={`text-xs mt-0.5 ${msg.from === "me" ? "text-blue-100" : "text-gray-400"}`}
                >
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3 bg-white border-t border-blue-100 flex gap-2 items-center">
          <button
            type="button"
            className="text-gray-400 hover:text-yellow-500 transition-colors"
          >
            <SmilePlus className="w-5 h-5" />
          </button>
          <Input
            data-ocid="kids.chat.message.input"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Say something fun..."
            className="rounded-xl border-blue-200 flex-1 text-sm"
          />
          <Button
            data-ocid="kids.chat.send.button"
            onClick={handleSend}
            size="sm"
            className="rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 border-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
