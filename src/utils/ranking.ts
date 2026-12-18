import type {
  IGlobalRankingItem,
  IUserMediaEntry,
} from "@ptypes/collection.types";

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
      if (Math.abs(diff) > 1e-6) {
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
      if (Math.abs(diff) > 1e-6) {
        return diff;
      }
      return compareTieBreak(a, b);
    });
}

function sortGlobalBestRated(
  items: IGlobalRankingItem[],
): IGlobalRankingItem[] {
  return items.slice().sort((a, b) => {
    const diff = b.average - a.average;
    if (Math.abs(diff) > 1e-6) {
      return diff;
    }
    if (b.count !== a.count) {
      return b.count - a.count;
    }
    return a.title.localeCompare(b.title, "es");
  });
}

function sortGlobalWorstRated(
  items: IGlobalRankingItem[],
): IGlobalRankingItem[] {
  return items.slice().sort((a, b) => {
    const diff = a.average - b.average;
    if (Math.abs(diff) > 1e-6) {
      return diff;
    }
    if (b.count !== a.count) {
      return b.count - a.count;
    }
    return a.title.localeCompare(b.title, "es");
  });
}

export {
  sortBestRated,
  sortGlobalBestRated,
  sortGlobalWorstRated,
  sortWorstRated,
};
