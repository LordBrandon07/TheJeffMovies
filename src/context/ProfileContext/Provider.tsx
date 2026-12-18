import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { ICommunityState } from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";
import {
  createProfileApi,
  deleteProfileApi,
  fetchCommunityState,
  migrateLegacyStorage,
  updateProfileApi,
} from "@services/api/communityApi";
import { getActiveProfileId, saveActiveProfileId } from "@services/storage";
import { STORAGE_KEYS } from "@services/storage/keys";
import { readStorage } from "@services/storage/storageHelpers";

import { ProfileContext, type IProfileContextValue } from "./context";

const EMPTY_STATE: ICommunityState = {
  profiles: [],
  watchedByProfile: {},
  ratingsByMedia: {},
  globalRatings: {},
  comments: [],
};

const MIGRATION_FLAG_KEY = "thejeffmovies:v2:migrated";

function normalizeProfile(raw: IProfile): IProfile {
  return {
    id: raw.id,
    name: raw.name,
    avatarType:
      raw.avatarType === "custom" && raw.avatarDataUrl ? "custom" : "preset",
    avatarId: /^avatar[1-4]$/.test(raw.avatarId) ? raw.avatarId : "avatar1",
    avatarDataUrl:
      raw.avatarType === "custom" && raw.avatarDataUrl
        ? raw.avatarDataUrl
        : null,
    createdAt: raw.createdAt,
  };
}

function ProfileProvider({ children }: { children: ReactNode }) {
  const [communityState, setCommunityState] =
    useState<ICommunityState>(EMPTY_STATE);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() =>
    getActiveProfileId(),
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const applyCommunityState = useCallback((next: ICommunityState) => {
    const normalizedProfiles = next.profiles.map(normalizeProfile);
    setCommunityState({
      ...next,
      profiles: normalizedProfiles,
    });
    setActiveProfileId((prevId) => {
      const stillExists = normalizedProfiles.some((p) => p.id === prevId);
      const resolved = stillExists
        ? prevId
        : (normalizedProfiles[0]?.id ?? null);
      if (resolved !== prevId) {
        saveActiveProfileId(resolved);
      }
      return resolved;
    });
  }, []);

  const refreshCommunityState = useCallback(async () => {
    try {
      const fresh = await fetchCommunityState();
      applyCommunityState(fresh);
      setSyncError(null);
    } catch (error) {
      setSyncError(
        error instanceof Error
          ? error.message
          : "No se pudo sincronizar con la base de datos compartida.",
      );
    }
  }, [applyCommunityState]);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const alreadyMigrated = readStorage<boolean>(MIGRATION_FLAG_KEY, false);
        const legacyProfiles = readStorage<IProfile[]>(
          STORAGE_KEYS.profiles,
          [],
        );
        const legacyCollections = readStorage<
          Record<string, Record<string, object>>
        >(STORAGE_KEYS.collections, {});

        let state: ICommunityState;
        if (
          !alreadyMigrated &&
          (legacyProfiles.length > 0 ||
            Object.keys(legacyCollections).length > 0)
        ) {
          state = await migrateLegacyStorage({
            profiles: legacyProfiles,
            collections: legacyCollections,
          });
          try {
            window.localStorage.setItem(MIGRATION_FLAG_KEY, "true");
          } catch {
            // Ignore storage errors
          }
        } else {
          state = await fetchCommunityState();
        }

        if (!active) return;
        applyCommunityState(state);
        setSyncError(null);
      } catch (error) {
        if (!active) return;
        setSyncError(
          error instanceof Error
            ? error.message
            : "Error al cargar los datos compartidos.",
        );
      } finally {
        if (active) setIsHydrated(true);
      }
    }

    void hydrate();

    return () => {
      active = false;
    };
  }, [applyCommunityState]);

  const activeProfile = useMemo(
    () =>
      communityState.profiles.find(
        (profile) => profile.id === activeProfileId,
      ) ??
      communityState.profiles[0] ??
      null,
    [communityState.profiles, activeProfileId],
  );

  const openCreateModal = useCallback(() => setIsCreateModalOpen(true), []);
  const closeCreateModal = useCallback(() => setIsCreateModalOpen(false), []);

  const createProfile = useCallback(
    async (input: IProfileInput): Promise<IProfile | null> => {
      const { profile, state } = await createProfileApi(input);
      setActiveProfileId(profile.id);
      saveActiveProfileId(profile.id);
      applyCommunityState(state);
      return normalizeProfile(profile);
    },
    [applyCommunityState],
  );

  const updateProfile = useCallback(
    async (id: string, input: IProfileInput): Promise<void> => {
      const { state } = await updateProfileApi(id, input);
      applyCommunityState(state);
    },
    [applyCommunityState],
  );

  const deleteProfile = useCallback(
    async (id: string): Promise<void> => {
      const { state } = await deleteProfileApi(id);
      applyCommunityState(state);
    },
    [applyCommunityState],
  );

  const selectProfile = useCallback((id: string) => {
    setActiveProfileId(id);
    saveActiveProfileId(id);
  }, []);

  const value = useMemo<IProfileContextValue>(
    () => ({
      profiles: communityState.profiles,
      activeProfile,
      communityState,
      isHydrated,
      isCreateModalOpen,
      syncError,
      openCreateModal,
      closeCreateModal,
      applyCommunityState,
      refreshCommunityState,
      createProfile,
      updateProfile,
      deleteProfile,
      selectProfile,
    }),
    [
      communityState,
      activeProfile,
      isHydrated,
      isCreateModalOpen,
      syncError,
      openCreateModal,
      closeCreateModal,
      applyCommunityState,
      refreshCommunityState,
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
