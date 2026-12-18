import { createContext, useContext } from "react";

import type { IProfile, IProfileInput } from "@ptypes/profile.types";

interface IProfileContextValue {
  profiles: IProfile[];
  activeProfile: IProfile | null;
  isCreateModalOpen: boolean;
  openCreateModal: () => void;
  closeCreateModal: () => void;
  createProfile: (input: IProfileInput) => IProfile;
  updateProfile: (id: string, input: IProfileInput) => void;
  deleteProfile: (id: string) => void;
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
