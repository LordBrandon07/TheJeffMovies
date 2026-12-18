import { useCallback, useMemo, useState, type ReactNode } from "react";

import type { IProfile, IProfileInput } from "@ptypes/profile.types";
import {
  deleteProfileEntries,
  getActiveProfileId,
  getProfiles,
  saveActiveProfileId,
  saveProfiles,
} from "@services/storage";

import { ProfileContext, type IProfileContextValue } from "./context";

function generateProfileId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `profile-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function readInitialProfileState(): {
  profiles: IProfile[];
  activeProfileId: string | null;
} {
  const storedProfiles = getProfiles();
  const storedActiveId = getActiveProfileId();
  const activeExists = storedProfiles.some(
    (profile) => profile.id === storedActiveId,
  );
  const resolvedActiveId = activeExists
    ? storedActiveId
    : (storedProfiles[0]?.id ?? null);

  if (resolvedActiveId !== storedActiveId) {
    saveActiveProfileId(resolvedActiveId);
  }

  return {
    profiles: storedProfiles,
    activeProfileId: resolvedActiveId,
  };
}

function ProfileProvider({ children }: { children: ReactNode }) {
  const [initialState] = useState(readInitialProfileState);
  const [profiles, setProfiles] = useState<IProfile[]>(initialState.profiles);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(
    initialState.activeProfileId,
  );
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const activeProfile = useMemo(
    () =>
      profiles.find((profile) => profile.id === activeProfileId) ??
      profiles[0] ??
      null,
    [profiles, activeProfileId],
  );

  const openCreateModal = useCallback(() => {
    setIsCreateModalOpen(true);
  }, []);

  const closeCreateModal = useCallback(() => {
    setIsCreateModalOpen(false);
  }, []);

  const createProfile = useCallback((input: IProfileInput): IProfile => {
    const newProfile: IProfile = {
      id: generateProfileId(),
      name: input.name.trim(),
      avatarId: input.avatarId,
      createdAt: new Date().toISOString(),
    };

    setProfiles((prev) => {
      const next = [...prev, newProfile];
      saveProfiles(next);
      return next;
    });

    setActiveProfileId(newProfile.id);
    saveActiveProfileId(newProfile.id);
    return newProfile;
  }, []);

  const updateProfile = useCallback((id: string, input: IProfileInput) => {
    setProfiles((prev) => {
      const next = prev.map((profile) =>
        profile.id === id
          ? {
              ...profile,
              name: input.name.trim(),
              avatarId: input.avatarId,
            }
          : profile,
      );
      saveProfiles(next);
      return next;
    });
  }, []);

  const deleteProfile = useCallback(
    (id: string) => {
      deleteProfileEntries(id);
      setProfiles((prev) => {
        const next = prev.filter((profile) => profile.id !== id);
        saveProfiles(next);

        if (activeProfileId === id) {
          const fallbackId = next[0]?.id ?? null;
          setActiveProfileId(fallbackId);
          saveActiveProfileId(fallbackId);
        }

        return next;
      });
    },
    [activeProfileId],
  );

  const selectProfile = useCallback((id: string) => {
    setActiveProfileId(id);
    saveActiveProfileId(id);
  }, []);

  const value = useMemo<IProfileContextValue>(
    () => ({
      profiles,
      activeProfile,
      isCreateModalOpen,
      openCreateModal,
      closeCreateModal,
      createProfile,
      updateProfile,
      deleteProfile,
      selectProfile,
    }),
    [
      profiles,
      activeProfile,
      isCreateModalOpen,
      openCreateModal,
      closeCreateModal,
      createProfile,
      updateProfile,
      deleteProfile,
      selectProfile,
    ],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export { ProfileProvider };
