import { createContext, useContext } from "react";

import type { ICommunityState } from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

interface IProfileContextValue {
  activeProfile: IProfile | null;
  clerkEmail: string;
  communityState: ICommunityState;
  isHydrated: boolean;
  syncError: string | null;
  getAuthToken: () => Promise<string | null>;
  applyCommunityState: (state: ICommunityState) => void;
  refreshCommunityState: () => Promise<void>;
  updateMyProfile: (input: IProfileInput) => Promise<void>;
  signOutUser: () => Promise<void>;
}

const ProfileContext = createContext<IProfileContextValue | undefined>(
  undefined,
);

function useProfile(): IProfileContextValue {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error("useProfile debe utilizarse dentro de ProfileProvider");
  }
  return context;
}

export { ProfileContext, useProfile };
export type { IProfileContextValue };
