import { createContext, useContext } from "react";

import type { ICommunityState } from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

interface IProfileContextValue {
  profiles: IProfile[];
  activeProfile: IProfile | null;
  communityState: ICommunityState;
  isHydrated: boolean;
  isCreateModalOpen: boolean;
  syncError: string | null;
  openCreateModal: () => void;
  closeCreateModal: () => void;
  applyCommunityState: (state: ICommunityState) => void;
  refreshCommunityState: () => Promise<void>;
  createProfile: (input: IProfileInput) => Promise<IProfile | null>;
  updateProfile: (id: string, input: IProfileInput) => Promise<void>;
  deleteProfile: (id: string) => Promise<void>;
  selectProfile: (id: string) => void;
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
