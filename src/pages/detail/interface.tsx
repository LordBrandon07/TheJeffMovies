import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  Film,
  Layers,
  Star,
  Trash2,
  UserPlus,
} from "lucide-react";

import { MediaSection } from "@components/cards/MediaSection";
import { ApiSetupBanner } from "@components/feedback/ApiSetupBanner";
import { RatingModal } from "@components/modals/RatingModal";
import { labels } from "@i18n/labels";
import type { IUserMediaEntry } from "@ptypes/collection.types";
import type { IMediaDetail, IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";
import {
  formatReleaseDate,
  formatRuntime,
  formatShortDate,
} from "@utils/formatters";
import { toMediaSnapshot } from "@utils/mediaKey";

import {
  StyledActionsRow,
  StyledBackButton,
  StyledBadgesRow,
  StyledBigScore,
  StyledCastCard,
  StyledCastFallback,
  StyledCastImg,
  StyledCastInfo,
  StyledCastRail,
  StyledCommentBox,
  StyledDangerBtn,
  StyledDetail,
  StyledErrorBox,
  StyledFactItem,
  StyledFactsRow,
  StyledGenreChip,
  StyledHeroBanner,
  StyledHeroGrid,
  StyledInteractionCard,
  StyledInteractionHeader,
  StyledInteractionTitle,
  StyledMainInfo,
  StyledMetaGrid,
  StyledMetaItem,
  StyledOriginalTitle,
  StyledPoster,
  StyledPosterFallback,
  StyledPrimaryBtn,
  StyledScoreShowcase,
  StyledSecondaryBtn,
  StyledSectionBlock,
  StyledSectionTitle,
  StyledStatusPill,
  StyledSynopsisBlock,
  StyledTagline,
  StyledTitle,
  StyledTrailerWrapper,
  StyledTypeBadge,
} from "./styles";

interface IDetailUIProps {
  detail: IMediaDetail | null;
  similar: IMediaSummary[];
  isLoading: boolean;
  errorMessage: string | null;
  missingCredentials: boolean;
  hasActiveProfile: boolean;
  entry?: IUserMediaEntry;
  isRatingModalOpen: boolean;
  onBack: () => void;
  onRetry: () => void;
  onCreateProfile: () => void;
  onMarkAsWatchedAndOpenRating: () => void;
  onOpenRatingModal: () => void;
  onCloseRatingModal: () => void;
  onSaveRating: (rating: number | null, comment: string) => void;
  onRemoveFromWatched: () => void;
}

function DetailUI({
  detail,
  similar,
  isLoading,
  errorMessage,
  missingCredentials,
  hasActiveProfile,
  entry,
  isRatingModalOpen,
  onBack,
  onRetry,
  onCreateProfile,
  onMarkAsWatchedAndOpenRating,
  onOpenRatingModal,
  onCloseRatingModal,
  onSaveRating,
  onRemoveFromWatched,
}: IDetailUIProps) {
  if (missingCredentials) {
    return (
      <StyledDetail>
        <StyledBackButton type="button" onClick={onBack}>
          <ArrowLeft size={16} />
          {labels.detail.back}
        </StyledBackButton>
        <ApiSetupBanner />
      </StyledDetail>
    );
  }

  if (isLoading) {
    return (
      <StyledDetail>
        <StyledBackButton type="button" onClick={onBack}>
          <ArrowLeft size={16} />
          {labels.detail.back}
        </StyledBackButton>
        <p>{labels.common.loading}</p>
      </StyledDetail>
    );
  }

  if (errorMessage || !detail) {
    return (
      <StyledDetail>
        <StyledBackButton type="button" onClick={onBack}>
          <ArrowLeft size={16} />
          {labels.detail.back}
        </StyledBackButton>
        <StyledErrorBox>
          <span>{errorMessage ?? labels.errors.notFound}</span>
          <StyledSecondaryBtn type="button" onClick={onRetry}>
            {labels.common.retry}
          </StyledSecondaryBtn>
        </StyledErrorBox>
      </StyledDetail>
    );
  }

  const backdropUrl = buildImageUrl(detail.backdropPath, "w1280");
  const posterUrl = buildImageUrl(detail.posterPath, "w500");
  const typeLabel =
    detail.mediaType === "movie" ? labels.common.movie : labels.common.tv;
  const isWatched = Boolean(entry?.watched);
  const userRating = entry?.rating ?? null;
  const statusTone =
    userRating !== null ? "rated" : isWatched ? "pending" : "unwatched";

  const snapshot = toMediaSnapshot(detail);

  return (
    <StyledDetail>
      <StyledBackButton type="button" onClick={onBack}>
        <ArrowLeft size={16} />
        {labels.detail.back}
      </StyledBackButton>

      <StyledHeroBanner $backdropUrl={backdropUrl}>
        <StyledHeroGrid>
          {posterUrl ? (
            <StyledPoster src={posterUrl} alt={detail.title} />
          ) : (
            <StyledPosterFallback>
              <Film size={36} />
              <span>{labels.common.noPoster}</span>
            </StyledPosterFallback>
          )}

          <StyledMainInfo>
            <StyledBadgesRow>
              <StyledTypeBadge $mediaType={detail.mediaType}>
                {typeLabel}
              </StyledTypeBadge>
              {detail.genres.map((genre) => (
                <StyledGenreChip key={genre.id}>{genre.name}</StyledGenreChip>
              ))}
            </StyledBadgesRow>

            <div>
              <StyledTitle>{detail.title}</StyledTitle>
              {detail.originalTitle !== detail.title && (
                <StyledOriginalTitle>
                  {labels.detail.originalTitle}: {detail.originalTitle}
                </StyledOriginalTitle>
              )}
            </div>

            {detail.tagline && <StyledTagline>{detail.tagline}</StyledTagline>}

            <StyledFactsRow>
              <StyledFactItem>
                <Calendar size={16} />
                {formatReleaseDate(detail.releaseDate)}
              </StyledFactItem>

              {detail.mediaType === "movie" && (
                <StyledFactItem>
                  <Clock size={16} />
                  {formatRuntime(detail.runtimeMinutes)}
                </StyledFactItem>
              )}

              {detail.mediaType === "tv" && detail.numberOfSeasons !== null && (
                <StyledFactItem>
                  <Layers size={16} />
                  {detail.numberOfSeasons} {labels.detail.seasons.toLowerCase()}
                  {detail.numberOfEpisodes !== null
                    ? ` · ${detail.numberOfEpisodes} ${labels.detail.episodes.toLowerCase()}`
                    : ""}
                </StyledFactItem>
              )}
            </StyledFactsRow>

            <StyledSynopsisBlock>
              <h2>{labels.detail.synopsis}</h2>
              <p>{detail.overview || labels.detail.noSynopsis}</p>
            </StyledSynopsisBlock>

            <StyledMetaGrid>
              {detail.directors.length > 0 && (
                <StyledMetaItem>
                  <span>{labels.detail.directors}</span>
                  <strong>{detail.directors.join(", ")}</strong>
                </StyledMetaItem>
              )}
              {detail.creators.length > 0 && (
                <StyledMetaItem>
                  <span>{labels.detail.creators}</span>
                  <strong>{detail.creators.join(", ")}</strong>
                </StyledMetaItem>
              )}
              {detail.status && (
                <StyledMetaItem>
                  <span>{labels.detail.status}</span>
                  <strong>{detail.status}</strong>
                </StyledMetaItem>
              )}
              {detail.originCountries.length > 0 && (
                <StyledMetaItem>
                  <span>{labels.detail.originCountry}</span>
                  <strong>{detail.originCountries.join(", ")}</strong>
                </StyledMetaItem>
              )}
              {detail.originalLanguage && (
                <StyledMetaItem>
                  <span>{labels.detail.originalLanguage}</span>
                  <strong>{detail.originalLanguage.toUpperCase()}</strong>
                </StyledMetaItem>
              )}
              {detail.productionCompanies.length > 0 && (
                <StyledMetaItem>
                  <span>{labels.detail.production}</span>
                  <strong>
                    {detail.productionCompanies.slice(0, 3).join(", ")}
                  </strong>
                </StyledMetaItem>
              )}
            </StyledMetaGrid>
          </StyledMainInfo>
        </StyledHeroGrid>
      </StyledHeroBanner>

      <StyledInteractionCard>
        <StyledInteractionHeader>
          <StyledInteractionTitle>
            {labels.detail.yourRatingTitle}
          </StyledInteractionTitle>

          <StyledStatusPill $tone={statusTone}>
            {userRating !== null ? (
              <>
                <CheckCircle2 size={15} />
                {labels.common.watched} · {userRating}/10
              </>
            ) : isWatched ? (
              <>
                <Clock size={15} />
                {labels.detail.watchedPendingStatus}
              </>
            ) : (
              labels.detail.notWatchedStatus
            )}
          </StyledStatusPill>
        </StyledInteractionHeader>

        {!hasActiveProfile ? (
          <>
            <p style={{ color: "#cbd5e1", fontSize: "0.9375rem" }}>
              {labels.detail.noProfileNotice}
            </p>
            <StyledActionsRow>
              <StyledPrimaryBtn type="button" onClick={onCreateProfile}>
                <UserPlus size={18} />
                {labels.detail.selectOrCreateProfile}
              </StyledPrimaryBtn>
            </StyledActionsRow>
          </>
        ) : (
          <>
            {userRating !== null && (
              <StyledScoreShowcase>
                <StyledBigScore>
                  <Star size={22} fill="currentColor" color="#f5b301" />
                  <strong>{userRating}</strong>
                  <span>/ 10</span>
                </StyledBigScore>
                {entry?.ratedAt && (
                  <span style={{ color: "#94a3b8", fontSize: "0.875rem" }}>
                    {labels.detail.ratedAtLabel}{" "}
                    {formatShortDate(entry.ratedAt)}
                  </span>
                )}
              </StyledScoreShowcase>
            )}

            {entry?.comment && (
              <StyledCommentBox>
                <span>{labels.detail.yourCommentLabel}</span>
                <p>{entry.comment}</p>
              </StyledCommentBox>
            )}

            <StyledActionsRow>
              {!isWatched && (
                <StyledPrimaryBtn
                  type="button"
                  onClick={onMarkAsWatchedAndOpenRating}
                >
                  <Eye size={18} />
                  {labels.detail.markAsWatched}
                </StyledPrimaryBtn>
              )}

              {isWatched && (
                <>
                  <StyledPrimaryBtn type="button" onClick={onOpenRatingModal}>
                    <Edit3 size={18} />
                    {userRating !== null
                      ? labels.detail.editRating
                      : labels.detail.rateNow}
                  </StyledPrimaryBtn>
                  <StyledDangerBtn type="button" onClick={onRemoveFromWatched}>
                    <Trash2 size={16} />
                    {labels.detail.removeFromWatched}
                  </StyledDangerBtn>
                </>
              )}
            </StyledActionsRow>
          </>
        )}
      </StyledInteractionCard>

      {detail.trailer && (
        <StyledSectionBlock>
          <StyledSectionTitle>{labels.detail.trailer}</StyledSectionTitle>
          <StyledTrailerWrapper>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${detail.trailer.key}`}
              title={detail.trailer.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </StyledTrailerWrapper>
        </StyledSectionBlock>
      )}

      <StyledSectionBlock>
        <StyledSectionTitle>{labels.detail.cast}</StyledSectionTitle>
        {detail.cast.length === 0 ? (
          <p style={{ color: "#94a3b8" }}>{labels.detail.noCast}</p>
        ) : (
          <StyledCastRail>
            {detail.cast.map((member) => {
              const profileImg = buildImageUrl(member.profilePath, "w185");
              return (
                <StyledCastCard key={member.id}>
                  {profileImg ? (
                    <StyledCastImg
                      src={profileImg}
                      alt={member.name}
                      loading="lazy"
                    />
                  ) : (
                    <StyledCastFallback>
                      {member.name.slice(0, 2).toUpperCase()}
                    </StyledCastFallback>
                  )}
                  <StyledCastInfo>
                    <strong>{member.name}</strong>
                    {member.character && <span>{member.character}</span>}
                  </StyledCastInfo>
                </StyledCastCard>
              );
            })}
          </StyledCastRail>
        )}
      </StyledSectionBlock>

      {similar.length > 0 && (
        <MediaSection title={labels.detail.recommendations} items={similar} />
      )}

      <RatingModal
        isOpen={isRatingModalOpen}
        media={snapshot}
        existingEntry={entry}
        onClose={onCloseRatingModal}
        onSave={onSaveRating}
        onRemove={onRemoveFromWatched}
      />
    </StyledDetail>
  );
}

export { DetailUI };
export type { IDetailUIProps };
