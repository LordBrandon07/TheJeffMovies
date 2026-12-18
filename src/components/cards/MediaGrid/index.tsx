import type { IMediaSummary } from "@ptypes/media.types";

import { MediaCard } from "@components/cards/MediaCard";

import {
  StyledGrid,
  StyledSkeletonBody,
  StyledSkeletonCard,
  StyledSkeletonLine,
  StyledSkeletonPoster,
} from "./styles";

interface IMediaGridProps {
  items: IMediaSummary[];
}

function MediaGrid({ items }: IMediaGridProps) {
  return (
    <StyledGrid>
      {items.map((item) => (
        <MediaCard key={`${item.mediaType}-${item.id}`} media={item} />
      ))}
    </StyledGrid>
  );
}

function MediaGridSkeleton({ count = 5 }: { count?: number }) {
  return (
    <StyledGrid>
      {Array.from({ length: count }).map((_, index) => (
        <StyledSkeletonCard key={index}>
          <StyledSkeletonPoster />
          <StyledSkeletonBody>
            <StyledSkeletonLine $width="85%" />
            <StyledSkeletonLine $width="50%" />
          </StyledSkeletonBody>
        </StyledSkeletonCard>
      ))}
    </StyledGrid>
  );
}

export { MediaGrid, MediaGridSkeleton };
export type { IMediaGridProps };
