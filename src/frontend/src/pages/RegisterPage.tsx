import { useMutation } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { useState } from "react";
import type { SelectedRole } from "../App";
import { UserRole } from "../backend";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useActor } from "../hooks/useActor";

interface RegisterPageProps {
  preselectedRole: SelectedRole;
  onRegistered: () => void;
}

export default function RegisterPage({
  preselectedRole,
  onRegistered,
}: RegisterPageProps) {
  const { actor } = useActor();
  const [username, setUsername] = useState("");
  const [role, setRole] = useState<SelectedRole>(preselectedRole);

  const registerMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !role) throw new Error("Missing data");
      const roleEnum =
        role === "parent"
          ? UserRole.parent
          : role === "kid"
            ? UserRole.kid
            : UserRole.mentor;
      await actor.registerUser(roleEnum, username, null, null);
    },
    onSuccess: onRegistered,
  });

  const roleOptions: { value: SelectedRole; label: string; color: string }[] = [
    {
      value: "parent",
      label: "Parent",
      color: "border-pink-400 bg-pink-50 text-pink-700",
    },
    {
      value: "kid",
      label: "Kid",
      color: "border-blue-400 bg-blue-50 text-blue-700",
    },
    {
      value: "mentor",
      label: "Mentor",
      color: "border-violet-400 bg-violet-50 text-violet-700",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-blue-50 p-6">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md border border-pink-100">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-400 to-blue-400 flex items-center justify-center shadow-lg mx-auto mb-3">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">
            Welcome to Renova!
          </h1>
          <p className="text-gray-500 mt-1">
            Complete your profile to get started
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">I am a...</p>
            <div className="grid grid-cols-3 gap-2">
              {roleOptions.map((opt) => (
                <button
                  type="button"
                  key={opt.value}
                  data-ocid={`register.${opt.value}.radio`}
                  onClick={() => setRole(opt.value)}
                  className={`py-2 px-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                    role === opt.value
                      ? `${opt.color} border-current`
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label
              htmlFor="username"
              className="text-sm font-medium text-gray-700 mb-2 block"
            >
              Username
            </Label>
            <Input
              id="username"
              data-ocid="register.username.input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
              className="rounded-xl border-gray-200 focus:border-pink-300"
            />
          </div>

          <Button
            data-ocid="register.submit_button"
            onClick={() => registerMutation.mutate()}
            disabled={!username || !role || registerMutation.isPending}
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-blue-500 hover:from-pink-600 hover:to-blue-600 text-white font-semibold py-3 border-0"
          >
            {registerMutation.isPending ? "Creating profile..." : "Join Renova"}
          </Button>

          {registerMutation.isError && (
            <p
              data-ocid="register.error_state"
              className="text-red-500 text-sm text-center"
            >
              Registration failed. Please try again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
