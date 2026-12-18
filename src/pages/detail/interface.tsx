import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Bookmark,
  BookmarkPlus,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  Film,
  Layers,
  MessageSquare,
  Star,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";

import { MediaSection } from "@components/cards/MediaSection";
import { ApiSetupBanner } from "@components/feedback/ApiSetupBanner";
import { EmptyState } from "@components/feedback/EmptyState";
import { ProfileAvatar } from "@components/feedback/ProfileAvatar";
import { RatingModal } from "@components/modals/RatingModal";
import { labels } from "@i18n/labels";
import type {
  IGlobalComment,
  IGlobalRatingSummary,
  IUserMediaEntry,
} from "@ptypes/collection.types";
import type { IMediaDetail, IMediaSummary } from "@ptypes/media.types";
import { buildImageUrl } from "@services/tmdb";
import {
  formatGlobalRating,
  formatPersonalRating,
  formatRatingCount,
  formatReleaseDate,
  formatRuntime,
  formatShortDate,
  getRatingTone,
} from "@utils/formatters";
import { toMediaSnapshot } from "@utils/mediaKey";

import {
  StyledActionsRow,
  StyledAuthorScorePill,
  StyledBackButton,
  StyledBadgesRow,
  StyledBigScore,
  StyledCastCard,
  StyledCastFallback,
  StyledCastImg,
  StyledCastInfo,
  StyledCastRail,
  StyledCommentAuthor,
  StyledCommentCard,
  StyledCommentForm,
  StyledCommentHeader,
  StyledCommentText,
  StyledCommentTextarea,
  StyledCommentsList,
  StyledDangerBtn,
  StyledDetail,
  StyledErrorBox,
  StyledFactItem,
  StyledFactsRow,
  StyledGenreChip,
  StyledGlobalCard,
  StyledHeroBanner,
  StyledHeroGrid,
  StyledInteractionCard,
  StyledInteractionHeader,
  StyledInteractionTitle,
  StyledMainInfo,
  StyledMetaGrid,
  StyledMetaItem,
  StyledMutedCopy,
  StyledNoScoreText,
  StyledOriginalTitle,
  StyledPoster,
  StyledPosterFallback,
  StyledPrimaryBtn,
  StyledScoreMeta,
  StyledScoreShowcase,
  StyledScoresGrid,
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
  activeProfileId: string | null;
  entry?: IUserMediaEntry;
  globalRating: IGlobalRatingSummary;
  comments: IGlobalComment[];
  inWatchlist: boolean;
  isRatingModalOpen: boolean;
  onBack: () => void;
  onRetry: () => void;
  onCreateProfile: () => void;
  onToggleWatchlist: () => void;
  onMarkAsWatchedAndOpenRating: () => void;
  onOpenRatingModal: () => void;
  onCloseRatingModal: () => void;
  onSaveRating: (rating: number | null, comment: string) => void;
  onDeleteRating: () => void;
  onRemoveFromWatched: () => void;
  onAddComment: (text: string) => void;
  onUpdateComment: (commentId: string, text: string) => void;
  onDeleteComment: (commentId: string) => void;
}

function DetailUI({
  detail,
  similar,
  isLoading,
  errorMessage,
  missingCredentials,
  hasActiveProfile,
  activeProfileId,
  entry,
  globalRating,
  comments,
  inWatchlist,
  isRatingModalOpen,
  onBack,
  onRetry,
  onCreateProfile,
  onToggleWatchlist,
  onMarkAsWatchedAndOpenRating,
  onOpenRatingModal,
  onCloseRatingModal,
  onSaveRating,
  onDeleteRating,
  onRemoveFromWatched,
  onAddComment,
  onUpdateComment,
  onDeleteComment,
}: IDetailUIProps) {
  const [newCommentText, setNewCommentText] = useState("");
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingCommentText, setEditingCommentText] = useState("");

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
        <StyledMutedCopy>{labels.common.loading}</StyledMutedCopy>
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

  const handleNewCommentSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newCommentText.trim();
    if (!trimmed) return;
    onAddComment(trimmed);
    setNewCommentText("");
  };

  const handleEditCommentSubmit = (event: FormEvent, commentId: string) => {
    event.preventDefault();
    const trimmed = editingCommentText.trim();
    if (!trimmed) return;
    onUpdateComment(commentId, trimmed);
    setEditingCommentId(null);
    setEditingCommentText("");
  };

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

      <StyledScoresGrid>
        <StyledGlobalCard>
          <StyledInteractionHeader>
            <StyledInteractionTitle>
              {labels.detail.globalRatingTitle}
            </StyledInteractionTitle>
            <Users size={20} />
          </StyledInteractionHeader>

          {globalRating.average !== null && globalRating.count > 0 ? (
            <StyledScoreShowcase>
              <StyledBigScore $variant="global">
                <Star size={24} fill="currentColor" />
                <strong>{formatGlobalRating(globalRating.average)}</strong>
                <span>/ 10</span>
              </StyledBigScore>
              <StyledScoreMeta>
                <strong>{formatRatingCount(globalRating.count)}</strong>
                <span>Promedio real de los perfiles de TheJeffMovies</span>
              </StyledScoreMeta>
            </StyledScoreShowcase>
          ) : (
            <StyledNoScoreText>
              {labels.detail.noGlobalRatings}
            </StyledNoScoreText>
          )}
        </StyledGlobalCard>

        <StyledInteractionCard>
          <StyledInteractionHeader>
            <StyledInteractionTitle>
              {labels.detail.yourRatingTitle}
            </StyledInteractionTitle>

            <StyledStatusPill $tone={statusTone}>
              {userRating !== null ? (
                <>
                  <CheckCircle2 size={15} />
                  {labels.common.watched} · {formatPersonalRating(userRating)}
                  /10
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
              <StyledMutedCopy>{labels.detail.noProfileNotice}</StyledMutedCopy>
              <StyledActionsRow>
                <StyledPrimaryBtn type="button" onClick={onCreateProfile}>
                  <UserPlus size={18} />
                  {labels.detail.selectOrCreateProfile}
                </StyledPrimaryBtn>
              </StyledActionsRow>
            </>
          ) : (
            <>
              {userRating !== null ? (
                <StyledScoreShowcase>
                  <StyledBigScore $variant="personal">
                    <Star size={20} fill="currentColor" />
                    <strong>{formatPersonalRating(userRating)}</strong>
                    <span>/ 10</span>
                  </StyledBigScore>
                  {entry?.ratedAt && (
                    <StyledScoreMeta>
                      <strong>{labels.common.yourScore}</strong>
                      <span>
                        {labels.detail.ratedAtLabel}{" "}
                        {formatShortDate(entry.ratedAt)}
                      </span>
                    </StyledScoreMeta>
                  )}
                </StyledScoreShowcase>
              ) : (
                <StyledNoScoreText>{labels.common.unrated}</StyledNoScoreText>
              )}

              <StyledActionsRow>
                {!isWatched && (
                  <>
                    <StyledPrimaryBtn
                      type="button"
                      onClick={onMarkAsWatchedAndOpenRating}
                    >
                      <Eye size={18} />
                      {labels.detail.markAsWatched}
                    </StyledPrimaryBtn>
                    <StyledSecondaryBtn
                      type="button"
                      onClick={onToggleWatchlist}
                    >
                      {inWatchlist ? (
                        <Bookmark size={16} fill="currentColor" />
                      ) : (
                        <BookmarkPlus size={16} />
                      )}
                      {inWatchlist
                        ? labels.watchlist.detailRemove
                        : labels.watchlist.detailAdd}
                    </StyledSecondaryBtn>
                  </>
                )}

                {isWatched && (
                  <>
                    <StyledPrimaryBtn type="button" onClick={onOpenRatingModal}>
                      <Edit3 size={16} />
                      {userRating !== null
                        ? labels.detail.editRating
                        : labels.detail.rateNow}
                    </StyledPrimaryBtn>
                    {userRating !== null && (
                      <StyledSecondaryBtn
                        type="button"
                        onClick={onDeleteRating}
                      >
                        {labels.detail.deleteRating}
                      </StyledSecondaryBtn>
                    )}
                    <StyledDangerBtn
                      type="button"
                      onClick={onRemoveFromWatched}
                    >
                      <Trash2 size={16} />
                      {labels.detail.removeFromWatched}
                    </StyledDangerBtn>
                  </>
                )}
              </StyledActionsRow>
            </>
          )}
        </StyledInteractionCard>
      </StyledScoresGrid>

      <StyledSectionBlock>
        <StyledSectionTitle>
          {labels.detail.comments.title} ({comments.length})
        </StyledSectionTitle>

        {hasActiveProfile && (
          <StyledCommentForm onSubmit={handleNewCommentSubmit}>
            <StyledCommentTextarea
              value={newCommentText}
              onChange={(event) => setNewCommentText(event.target.value)}
              placeholder={labels.detail.comments.addPlaceholder}
              maxLength={1000}
            />
            <StyledActionsRow>
              <StyledPrimaryBtn type="submit" disabled={!newCommentText.trim()}>
                <MessageSquare size={16} />
                {labels.detail.comments.submitButton}
              </StyledPrimaryBtn>
            </StyledActionsRow>
          </StyledCommentForm>
        )}

        {comments.length === 0 ? (
          <EmptyState
            icon={<MessageSquare size={22} />}
            title={labels.detail.comments.emptyTitle}
            description={labels.detail.comments.emptyDescription}
          />
        ) : (
          <StyledCommentsList>
            {comments.map((comment) => {
              const isOwner = activeProfileId === comment.profileId;
              const isEditing = editingCommentId === comment.id;
              const scoreTone =
                comment.authorRating !== null
                  ? getRatingTone(comment.authorRating)
                  : "none";

              return (
                <StyledCommentCard key={comment.id}>
                  <StyledCommentHeader>
                    <StyledCommentAuthor>
                      <ProfileAvatar
                        name={comment.authorName}
                        avatarType={comment.authorAvatarType}
                        avatarId={comment.authorAvatarId}
                        avatarDataUrl={comment.authorAvatarDataUrl}
                        size={40}
                        bordered
                      />
                      <div>
                        <strong>{comment.authorName}</strong>
                        <span>{formatShortDate(comment.updatedAt)}</span>
                      </div>
                    </StyledCommentAuthor>

                    <StyledAuthorScorePill
                      $tone={scoreTone}
                      title={labels.detail.comments.authorScoreLabel}
                    >
                      {comment.authorRating !== null ? (
                        <>
                          <Star size={12} fill="currentColor" />
                          {formatPersonalRating(comment.authorRating)} / 10
                        </>
                      ) : (
                        labels.detail.comments.noScoreBadge
                      )}
                    </StyledAuthorScorePill>
                  </StyledCommentHeader>

                  {isEditing ? (
                    <form
                      onSubmit={(event) =>
                        handleEditCommentSubmit(event, comment.id)
                      }
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      <StyledCommentTextarea
                        value={editingCommentText}
                        onChange={(event) =>
                          setEditingCommentText(event.target.value)
                        }
                        maxLength={1000}
                      />
                      <StyledActionsRow>
                        <StyledPrimaryBtn type="submit">
                          {labels.detail.comments.saveButton}
                        </StyledPrimaryBtn>
                        <StyledSecondaryBtn
                          type="button"
                          onClick={() => setEditingCommentId(null)}
                        >
                          {labels.common.cancel}
                        </StyledSecondaryBtn>
                      </StyledActionsRow>
                    </form>
                  ) : (
                    <StyledCommentText>{comment.text}</StyledCommentText>
                  )}

                  {isOwner && !isEditing && (
                    <StyledActionsRow>
                      <StyledSecondaryBtn
                        type="button"
                        onClick={() => {
                          setEditingCommentId(comment.id);
                          setEditingCommentText(comment.text);
                        }}
                      >
                        <Edit3 size={14} />
                        {labels.detail.comments.editButton}
                      </StyledSecondaryBtn>
                      <StyledDangerBtn
                        type="button"
                        onClick={() => onDeleteComment(comment.id)}
                      >
                        <Trash2 size={14} />
                        {labels.detail.comments.deleteButton}
                      </StyledDangerBtn>
                    </StyledActionsRow>
                  )}
                </StyledCommentCard>
              );
            })}
          </StyledCommentsList>
        )}
      </StyledSectionBlock>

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
          <StyledMutedCopy>{labels.detail.noCast}</StyledMutedCopy>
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
        onDeleteRating={onDeleteRating}
        onRemove={onRemoveFromWatched}
      />
    </StyledDetail>
  );
}

export { DetailUI };
export type { IDetailUIProps };
