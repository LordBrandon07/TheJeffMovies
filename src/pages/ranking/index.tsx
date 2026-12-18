import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCollection } from "@context/CollectionContext";
import { useProfile } from "@context/ProfileContext";
import type { MediaFilter, RankingOrder } from "@enums/media";
import type { IUserMediaEntry } from "@ptypes/collection.types";

import { RankingUI } from "./interface";

function Ranking() {
  const navigate = useNavigate();
  const { activeProfile } = useProfile();
  const { bestRated, worstRated, pendingRating, rateMedia, removeFromWatched } =
    useCollection();

  const [order, setOrder] = useState<RankingOrder>("best");
  const [typeFilter, setTypeFilter] = useState<MediaFilter>("all");
  const [editingEntry, setEditingEntry] = useState<IUserMediaEntry | null>(
    null,
  );

  const items = useMemo(() => {
    const base = order === "best" ? bestRated : worstRated;
    if (typeFilter === "all") return base;
    return base.filter((entry) => entry.mediaType === typeFilter);
  }, [order, bestRated, worstRated, typeFilter]);

  const handleSaveRating = (rating: number | null, comment: string) => {
    if (!editingEntry) return;
    rateMedia({
      media: editingEntry,
      rating,
      comment,
    });
  };

  const handleRemoveEntry = (entry: IUserMediaEntry) => {
    removeFromWatched(entry.mediaType, entry.mediaId);
  };

  return (
    <RankingUI
      hasActiveProfile={Boolean(activeProfile)}
      onGoToProfiles={() => navigate("/profiles")}
      onExploreCatalog={() => navigate("/")}
      onGoToPending={() => navigate("/collection?tab=pending-rating")}
      order={order}
      onOrderChange={setOrder}
      typeFilter={typeFilter}
      onTypeFilterChange={setTypeFilter}
      items={items}
      totalRatedCount={bestRated.length}
      pendingCount={pendingRating.length}
      editingEntry={editingEntry}
      onOpenRatingModal={setEditingEntry}
      onCloseRatingModal={() => setEditingEntry(null)}
      onSaveRating={handleSaveRating}
      onRemoveEntry={handleRemoveEntry}
    />
  );
}

export { Ranking };
