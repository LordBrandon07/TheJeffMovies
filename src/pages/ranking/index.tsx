import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCollection } from "@context/CollectionContext";
import { useProfile } from "@context/ProfileContext";
import type { MediaFilter, RankingOrder, RankingScope } from "@enums/media";
import type { IUserMediaEntry } from "@ptypes/collection.types";

import { RankingUI } from "./interface";

function Ranking() {
  const navigate = useNavigate();
  const { activeProfile } = useProfile();
  const {
    bestRated,
    worstRated,
    globalBestRated,
    globalWorstRated,
    pendingRating,
    getEntry,
    rateMedia,
    deleteRating,
    removeFromWatched,
  } = useCollection();

  const [scope, setScope] = useState<RankingScope>("global");
  const [order, setOrder] = useState<RankingOrder>("best");
  const [typeFilter, setTypeFilter] = useState<MediaFilter>("all");
  const [editingEntry, setEditingEntry] = useState<IUserMediaEntry | null>(
    null,
  );

  const globalItems = useMemo(() => {
    const base = order === "best" ? globalBestRated : globalWorstRated;
    if (typeFilter === "all") return base;
    return base.filter((item) => item.mediaType === typeFilter);
  }, [order, globalBestRated, globalWorstRated, typeFilter]);

  const personalItems = useMemo(() => {
    const base = order === "best" ? bestRated : worstRated;
    if (typeFilter === "all") return base;
    return base.filter((entry) => entry.mediaType === typeFilter);
  }, [order, bestRated, worstRated, typeFilter]);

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
    <RankingUI
      scope={scope}
      onScopeChange={setScope}
      hasActiveProfile={Boolean(activeProfile)}
      onGoToProfiles={() => navigate("/profiles")}
      onExploreCatalog={() => navigate("/")}
      onGoToPending={() => navigate("/collection?tab=pending-rating")}
      order={order}
      onOrderChange={setOrder}
      typeFilter={typeFilter}
      onTypeFilterChange={setTypeFilter}
      globalItems={globalItems}
      personalItems={personalItems}
      getPersonalScore={(mediaType, mediaId) =>
        getEntry(mediaType, mediaId)?.rating ?? null
      }
      totalGlobalCount={globalBestRated.length}
      totalPersonalCount={bestRated.length}
      pendingCount={pendingRating.length}
      editingEntry={editingEntry}
      onOpenRatingModal={setEditingEntry}
      onCloseRatingModal={() => setEditingEntry(null)}
      onSaveRating={handleSaveRating}
      onDeleteRating={handleDeleteRating}
      onRemoveEntry={handleRemoveEntry}
    />
  );
}

export { Ranking };
