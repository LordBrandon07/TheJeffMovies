import { MediaSection } from "@components/cards/MediaSection";
import { ApiSetupBanner } from "@components/feedback/ApiSetupBanner";
import { SearchBar } from "@components/inputs/SearchBar";
import type { MediaFilter } from "@enums/media";
import { labels } from "@i18n/labels";
import type { IMediaSummary } from "@ptypes/media.types";

import {
  StyledErrorBanner,
  StyledEyebrow,
  StyledHero,
  StyledHeroSubtitle,
  StyledHeroTitle,
  StyledHome,
  StyledNoticeButton,
  StyledNoticeText,
  StyledProfileNotice,
  StyledRetryButton,
} from "./styles";

interface IHomeUIProps {
  query: string;
  filter: MediaFilter;
  onQueryChange: (value: string) => void;
  onFilterChange: (filter: MediaFilter) => void;
  hasActiveProfile: boolean;
  onCreateProfileClick: () => void;
  missingCredentials: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
  trending: IMediaSummary[];
  popularMovies: IMediaSummary[];
  popularSeries: IMediaSummary[];
  upcomingMovies: IMediaSummary[];
  recommendations: IMediaSummary[];
}

function HomeUI({
  query,
  filter,
  onQueryChange,
  onFilterChange,
  hasActiveProfile,
  onCreateProfileClick,
  missingCredentials,
  isLoading,
  errorMessage,
  onRetry,
  trending,
  popularMovies,
  popularSeries,
  upcomingMovies,
  recommendations,
}: IHomeUIProps) {
  return (
    <StyledHome>
      <StyledHero>
        <StyledEyebrow>{labels.home.heroEyebrow}</StyledEyebrow>
        <StyledHeroTitle>{labels.home.heroTitle}</StyledHeroTitle>
        <StyledHeroSubtitle>{labels.home.heroSubtitle}</StyledHeroSubtitle>
        <SearchBar
          query={query}
          filter={filter}
          onQueryChange={onQueryChange}
          onFilterChange={onFilterChange}
        />
      </StyledHero>

      {!hasActiveProfile && (
        <StyledProfileNotice>
          <StyledNoticeText>
            <strong>{labels.home.noProfileTitle}</strong>
            <span>{labels.home.noProfileDescription}</span>
          </StyledNoticeText>
          <StyledNoticeButton type="button" onClick={onCreateProfileClick}>
            {labels.home.noProfileAction}
          </StyledNoticeButton>
        </StyledProfileNotice>
      )}

      {missingCredentials && <ApiSetupBanner />}

      {!missingCredentials && errorMessage && (
        <StyledErrorBanner>
          <span>{errorMessage}</span>
          <StyledRetryButton type="button" onClick={onRetry}>
            {labels.common.retry}
          </StyledRetryButton>
        </StyledErrorBanner>
      )}

      {!missingCredentials && !errorMessage && (
        <>
          <MediaSection
            title={labels.home.sections.trendingTitle}
            subtitle={labels.home.sections.trendingSubtitle}
            items={trending}
            isLoading={isLoading}
          />
          <MediaSection
            title={labels.home.sections.popularMoviesTitle}
            subtitle={labels.home.sections.popularMoviesSubtitle}
            items={popularMovies}
            isLoading={isLoading}
            actionLabel={labels.home.sections.popularMoviesLink}
            actionTo="/movies"
          />
          <MediaSection
            title={labels.home.sections.popularSeriesTitle}
            subtitle={labels.home.sections.popularSeriesSubtitle}
            items={popularSeries}
            isLoading={isLoading}
            actionLabel={labels.home.sections.popularSeriesLink}
            actionTo="/series"
          />
          <MediaSection
            title={labels.home.sections.upcomingTitle}
            subtitle={labels.home.sections.upcomingSubtitle}
            items={upcomingMovies}
            isLoading={isLoading}
          />
          <MediaSection
            title={labels.home.sections.recommendationsTitle}
            subtitle={labels.home.sections.recommendationsSubtitle}
            items={recommendations}
            isLoading={isLoading}
          />
        </>
      )}
    </StyledHome>
  );
}

export { HomeUI };
export type { IHomeUIProps };
