import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { UserRole } from "./backend";
import type { UserProfile } from "./backend";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import Landing from "./pages/Landing";
import RegisterPage from "./pages/RegisterPage";
import KidsPortal from "./pages/kids/KidsPortal";
import MentorPortal from "./pages/mentor/MentorPortal";
import ParentPortal from "./pages/parent/ParentPortal";

export type SelectedRole = "parent" | "kid" | "mentor" | null;

export default function App() {
  const { identity, login, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [selectedRole, setSelectedRole] = useState<SelectedRole>(null);

  const profileQuery = useQuery({
    queryKey: ["profile", identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return null;
      return await actor.getCallerUserProfile();
    },
    enabled: !!actor && !!identity,
  });

  const profile = profileQuery.data;
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  if (isInitializing || isLoggingIn || profileQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-300 border-t-blue-400 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading Renova...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Landing
        onLogin={(role) => {
          setSelectedRole(role);
          login();
        }}
      />
    );
  }

  if (!profile) {
    return (
      <RegisterPage
        preselectedRole={selectedRole}
        onRegistered={() =>
          queryClient.invalidateQueries({ queryKey: ["profile"] })
        }
      />
    );
  }

  if (profile.role === UserRole.parent)
    return <ParentPortal profile={profile} />;
  if (profile.role === UserRole.kid) return <KidsPortal profile={profile} />;
  if (profile.role === UserRole.mentor)
    return <MentorPortal profile={profile} />;

  return <div>Unknown role</div>;
}
