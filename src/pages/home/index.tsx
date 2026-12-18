import { useState } from "react";

import { useProfile } from "@context/ProfileContext";
import type { MediaFilter } from "@enums/media";
import { useMediaDiscovery } from "@hooks/useMediaDiscovery";

import { HomeUI } from "./interface";

function Home() {
  const { activeProfile, openCreateModal } = useProfile();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<MediaFilter>("all");

  const {
    trending,
    popularMovies,
    popularSeries,
    upcomingMovies,
    recommendations,
    isLoading,
    errorMessage,
    missingCredentials,
    retry,
  } = useMediaDiscovery();

  return (
    <HomeUI
      query={query}
      filter={filter}
      onQueryChange={setQuery}
      onFilterChange={setFilter}
      hasActiveProfile={Boolean(activeProfile)}
      onCreateProfileClick={openCreateModal}
      missingCredentials={missingCredentials}
      isLoading={isLoading}
      errorMessage={errorMessage}
      onRetry={retry}
      trending={trending}
      popularMovies={popularMovies}
      popularSeries={popularSeries}
      upcomingMovies={upcomingMovies}
      recommendations={recommendations}
    />
  );
}

export { Home };
