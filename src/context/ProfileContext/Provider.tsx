import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth, useClerk, useUser } from "@clerk/react";

import type { ICommunityState } from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";
import {
  fetchCommunityState,
  syncMyProfileApi,
  updateMyProfileApi,
} from "@services/api/communityApi";

import { ProfileContext, type IProfileContextValue } from "./context";

const EMPTY_STATE: ICommunityState = {
  currentProfile: null,
  watched: {},
  watchlist: {},
  ratingsByMedia: {},
  globalRatings: {},
  comments: [],
};

function normalizeProfile(raw: IProfile | null): IProfile | null {
  if (!raw) return null;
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
  const { isLoaded, isSignedIn, getToken } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();

  const [communityState, setCommunityState] =
    useState<ICommunityState>(EMPTY_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const clerkEmail = user?.primaryEmailAddress?.emailAddress ?? "";
  const clerkDisplayName =
    user?.fullName ||
    user?.username ||
    user?.firstName ||
    clerkEmail.split("@")[0] ||
    "Usuario";

  const applyCommunityState = useCallback((next: ICommunityState) => {
    setCommunityState({
      ...next,
      currentProfile: normalizeProfile(next.currentProfile),
    });
  }, []);

  const getAuthToken = useCallback(async () => {
    if (!isSignedIn) return null;
    return getToken();
  }, [isSignedIn, getToken]);

  const refreshCommunityState = useCallback(async () => {
    if (!isSignedIn) return;
    try {
      const token = await getToken();
      const fresh = await fetchCommunityState(token);
      applyCommunityState(fresh);
      setSyncError(null);
    } catch (error) {
      setSyncError(
        error instanceof Error
          ? error.message
          : "No se pudo sincronizar con la base de datos.",
      );
    }
  }, [isSignedIn, getToken, applyCommunityState]);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    if (!isSignedIn || !user) {
      return;
    }

    let active = true;

    async function syncProfile() {
      try {
        const token = await getToken();
        const { state } = await syncMyProfileApi(token, clerkDisplayName);
        if (!active) return;
        applyCommunityState(state);
        setSyncError(null);
      } catch (error) {
        if (!active) return;
        setSyncError(
          error instanceof Error
            ? error.message
            : "Error al sincronizar tu perfil con el servidor.",
        );
      } finally {
        if (active) {
          setIsHydrated(true);
        }
      }
    }

    void syncProfile();

    return () => {
      active = false;
    };
  }, [
    isLoaded,
    isSignedIn,
    user,
    clerkDisplayName,
    getToken,
    applyCommunityState,
  ]);

  const updateMyProfile = useCallback(
    async (input: IProfileInput) => {
      const token = await getToken();
      const { state } = await updateMyProfileApi(token, input);
      applyCommunityState(state);
      setSyncError(null);
    },
    [getToken, applyCommunityState],
  );

  const signOutUser = useCallback(async () => {
    await signOut({ redirectUrl: "/sign-in" });
    setCommunityState(EMPTY_STATE);
    setIsHydrated(false);
    setSyncError(null);
  }, [signOut]);

  const value = useMemo<IProfileContextValue>(
    () => ({
      activeProfile: isSignedIn ? communityState.currentProfile : null,
      clerkEmail,
      communityState: isSignedIn ? communityState : EMPTY_STATE,
      isHydrated: isLoaded && (!isSignedIn || isHydrated),
      syncError,
      getAuthToken,
      applyCommunityState,
      refreshCommunityState,
      updateMyProfile,
      signOutUser,
    }),
    [
      isLoaded,
      isSignedIn,
      communityState,
      clerkEmail,
      isHydrated,
      syncError,
      getAuthToken,
      applyCommunityState,
      refreshCommunityState,
      updateMyProfile,
      signOutUser,
    ],
  );

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export { ProfileProvider };
