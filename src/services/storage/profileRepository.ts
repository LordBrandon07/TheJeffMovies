import type { IProfile } from "@ptypes/profile.types";

import { STORAGE_KEYS } from "./keys";
import { readStorage, writeStorage } from "./storageHelpers";

function getProfiles(): IProfile[] {
  return readStorage<IProfile[]>(STORAGE_KEYS.profiles, []);
}

function saveProfiles(profiles: IProfile[]): void {
  writeStorage(STORAGE_KEYS.profiles, profiles);
}

function getActiveProfileId(): string | null {
  return readStorage<string | null>(STORAGE_KEYS.activeProfileId, null);
}

function saveActiveProfileId(profileId: string | null): void {
  writeStorage(STORAGE_KEYS.activeProfileId, profileId);
}

export { getActiveProfileId, getProfiles, saveActiveProfileId, saveProfiles };
