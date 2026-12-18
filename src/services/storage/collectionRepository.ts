import type { MediaType } from "@enums/media";
import type { IUserMediaEntry } from "@ptypes/collection.types";
import { buildMediaKey } from "@utils/mediaKey";

import { STORAGE_KEYS } from "./keys";
import { readStorage, writeStorage } from "./storageHelpers";

type CollectionsByProfile = Record<string, Record<string, IUserMediaEntry>>;

function readCollectionsMap(): CollectionsByProfile {
  return readStorage<CollectionsByProfile>(STORAGE_KEYS.collections, {});
}

function writeCollectionsMap(map: CollectionsByProfile): void {
  writeStorage(STORAGE_KEYS.collections, map);
}

function getEntriesByProfile(profileId: string): IUserMediaEntry[] {
  const map = readCollectionsMap();
  const profileEntries = map[profileId] ?? {};
  return Object.values(profileEntries).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
}

function upsertEntry(
  profileId: string,
  entry: IUserMediaEntry,
): IUserMediaEntry[] {
  const map = readCollectionsMap();
  const current = map[profileId] ?? {};
  map[profileId] = {
    ...current,
    [entry.key]: entry,
  };
  writeCollectionsMap(map);
  return getEntriesByProfile(profileId);
}

function removeEntry(
  profileId: string,
  mediaType: MediaType,
  mediaId: number,
): IUserMediaEntry[] {
  const map = readCollectionsMap();
  const current = map[profileId];
  if (!current) {
    return [];
  }
  const key = buildMediaKey(mediaType, mediaId);
  const next = { ...current };
  delete next[key];
  map[profileId] = next;
  writeCollectionsMap(map);
  return getEntriesByProfile(profileId);
}

function deleteProfileEntries(profileId: string): void {
  const map = readCollectionsMap();
  if (!(profileId in map)) {
    return;
  }
  const next = { ...map };
  delete next[profileId];
  writeCollectionsMap(next);
}

function getProfileCounts(profileId: string): {
  watchedCount: number;
  ratedCount: number;
} {
  const entries = getEntriesByProfile(profileId);
  const watched = entries.filter((entry) => entry.watched);
  const rated = watched.filter((entry) => entry.rating !== null);
  return {
    watchedCount: watched.length,
    ratedCount: rated.length,
  };
}

export {
  deleteProfileEntries,
  getEntriesByProfile,
  getProfileCounts,
  removeEntry,
  upsertEntry,
};
