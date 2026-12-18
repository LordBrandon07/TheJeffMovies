import type { IUserMediaEntry } from "@ptypes/collection.types";

function compareTieBreak(a: IUserMediaEntry, b: IUserMediaEntry): number {
  const dateA = a.ratedAt ?? a.updatedAt;
  const dateB = b.ratedAt ?? b.updatedAt;
  if (dateA !== dateB) {
    return dateB.localeCompare(dateA);
  }
  return a.title.localeCompare(b.title, "es");
}

function sortBestRated(entries: IUserMediaEntry[]): IUserMediaEntry[] {
  return entries
    .filter((entry) => entry.watched && entry.rating !== null)
    .slice()
    .sort((a, b) => {
      const diff = (b.rating ?? 0) - (a.rating ?? 0);
      if (diff !== 0) {
        return diff;
      }
      return compareTieBreak(a, b);
    });
}

function sortWorstRated(entries: IUserMediaEntry[]): IUserMediaEntry[] {
  return entries
    .filter((entry) => entry.watched && entry.rating !== null)
    .slice()
    .sort((a, b) => {
      const diff = (a.rating ?? 0) - (b.rating ?? 0);
      if (diff !== 0) {
        return diff;
      }
      return compareTieBreak(a, b);
    });
}

export { sortBestRated, sortWorstRated };
