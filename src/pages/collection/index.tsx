import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useCollection } from "@context/CollectionContext";
import { useProfile } from "@context/ProfileContext";
import type { CollectionTab } from "@enums/media";
import { useMediaDiscovery } from "@hooks/useMediaDiscovery";
import type { IUserMediaEntry } from "@ptypes/collection.types";
import { buildMediaKey } from "@utils/mediaKey";

import { CollectionUI } from "./interface";

const VALID_TABS: CollectionTab[] = [
  "all-watched",
  "movies",
  "tv",
  "pending-rating",
  "unwatched",
];

function Collection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { activeProfile } = useProfile();
  const {
    watchedEntries,
    watchedMovies,
    watchedSeries,
    pendingRating,
    stats,
    getEntry,
    rateMedia,
    deleteRating,
    removeFromWatched,
  } = useCollection();

  const {
    trending,
    popularMovies,
    popularSeries,
    upcomingMovies,
    isLoading: isLoadingUnwatched,
  } = useMediaDiscovery();

  const [editingEntry, setEditingEntry] = useState<IUserMediaEntry | null>(
    null,
  );

  const tabParam = searchParams.get("tab") as CollectionTab | null;
  const activeTab: CollectionTab =
    tabParam && VALID_TABS.includes(tabParam) ? tabParam : "all-watched";

  const handleTabChange = (tab: CollectionTab) => {
    setSearchParams({ tab });
  };

  const currentWatchedItems = useMemo(() => {
    switch (activeTab) {
      case "movies":
        return watchedMovies;
      case "tv":
        return watchedSeries;
      case "pending-rating":
        return pendingRating;
      default:
        return watchedEntries;
    }
  }, [activeTab, watchedEntries, watchedMovies, watchedSeries, pendingRating]);

  const unwatchedItems = useMemo(() => {
    const combined = [
      ...trending,
      ...popularMovies,
      ...popularSeries,
      ...upcomingMovies,
    ];
    const seen = new Set<string>();
    return combined.filter((item) => {
      const key = buildMediaKey(item.mediaType, item.id);
      if (seen.has(key)) return false;
      seen.add(key);
      return !getEntry(item.mediaType, item.id)?.watched;
    });
  }, [trending, popularMovies, popularSeries, upcomingMovies, getEntry]);

  const handleSaveRating = (rating: number | null, comment: string) => {
    if (!editingEntry) return;
    void rateMedia({
      media: editingEntry,
      rating,
      comment,
    });
  };

  const handleDeleteRating = (entry: IUserMediaEntry) => {
    void deleteRating(entry.mediaType, entry.mediaId);
  };

  const handleRemoveEntry = (entry: IUserMediaEntry) => {
    void removeFromWatched(entry.mediaType, entry.mediaId);
  };

  return (
    <CollectionUI
      hasActiveProfile={Boolean(activeProfile)}
      onGoToProfiles={() => navigate("/profiles")}
      stats={stats}
      activeTab={activeTab}
      onTabChange={handleTabChange}
      watchedItems={currentWatchedItems}
      unwatchedItems={unwatchedItems}
      isLoadingUnwatched={isLoadingUnwatched}
      editingEntry={editingEntry}
      onOpenRatingModal={setEditingEntry}
      onCloseRatingModal={() => setEditingEntry(null)}
      onSaveRating={handleSaveRating}
      onDeleteRating={handleDeleteRating}
      onRemoveEntry={handleRemoveEntry}
    />
  );
}

export { Collection };
