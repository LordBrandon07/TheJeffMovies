type MediaType = "movie" | "tv";

type MediaFilter = "all" | MediaType;

type CollectionTab =
  "all-watched" | "movies" | "tv" | "pending-rating" | "unwatched";

type RankingOrder = "best" | "worst";

type RankingScope = "global" | "personal";

type CatalogCategory = "popular" | "upcoming";

type CatalogWatchFilter = "all" | "unwatched" | "watched";

type WatchlistSort = "recent" | "oldest" | "title";

export type {
  CatalogCategory,
  CatalogWatchFilter,
  CollectionTab,
  MediaFilter,
  MediaType,
  RankingOrder,
  RankingScope,
  WatchlistSort,
};
