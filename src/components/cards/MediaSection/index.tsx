import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { MediaCard } from "@components/cards/MediaCard";
import { MediaGridSkeleton } from "@components/cards/MediaGrid";
import type { IMediaSummary } from "@ptypes/media.types";

import {
  StyledActionLink,
  StyledArrowButton,
  StyledArrowGroup,
  StyledCarouselRow,
  StyledHeader,
  StyledHeaderActions,
  StyledSection,
  StyledSubtitle,
  StyledTitle,
  StyledTitleGroup,
} from "./styles";

interface IMediaSectionProps {
  title: string;
  subtitle?: string;
  items: IMediaSummary[];
  isLoading?: boolean;
  actionLabel?: string;
  actionTo?: string;
}

function MediaSection({
  title,
  subtitle,
  items,
  isLoading = false,
  actionLabel,
  actionTo,
}: IMediaSectionProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);

  if (!isLoading && items.length === 0) {
    return null;
  }

  const handleScroll = (direction: "prev" | "next") => {
    const el = rowRef.current;
    if (!el) return;
    const distance = el.clientWidth * 0.8;
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <StyledSection>
      <StyledHeader>
        <StyledTitleGroup>
          <StyledTitle>{title}</StyledTitle>
          {subtitle && <StyledSubtitle>{subtitle}</StyledSubtitle>}
        </StyledTitleGroup>

        <StyledHeaderActions>
          {actionLabel && actionTo && (
            <StyledActionLink to={actionTo}>
              {actionLabel}
              <ArrowRight size={14} />
            </StyledActionLink>
          )}
          {!isLoading && items.length > 5 && (
            <StyledArrowGroup>
              <StyledArrowButton
                type="button"
                onClick={() => handleScroll("prev")}
                aria-label="Anterior"
              >
                <ChevronLeft size={16} />
              </StyledArrowButton>
              <StyledArrowButton
                type="button"
                onClick={() => handleScroll("next")}
                aria-label="Siguiente"
              >
                <ChevronRight size={16} />
              </StyledArrowButton>
            </StyledArrowGroup>
          )}
        </StyledHeaderActions>
      </StyledHeader>

      {isLoading ? (
        <MediaGridSkeleton count={5} />
      ) : (
        <StyledCarouselRow ref={rowRef}>
          {items.map((item) => (
            <MediaCard key={`${item.mediaType}-${item.id}`} media={item} />
          ))}
        </StyledCarouselRow>
      )}
    </StyledSection>
  );
}

export { MediaSection };
export type { IMediaSectionProps };
