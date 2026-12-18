import { ArrowRight } from "lucide-react";

import { MediaGrid, MediaGridSkeleton } from "@components/cards/MediaGrid";
import type { IMediaSummary } from "@ptypes/media.types";

import {
  StyledActionLink,
  StyledHeader,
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
  if (!isLoading && items.length === 0) {
    return null;
  }

  return (
    <StyledSection>
      <StyledHeader>
        <StyledTitleGroup>
          <StyledTitle>{title}</StyledTitle>
          {subtitle && <StyledSubtitle>{subtitle}</StyledSubtitle>}
        </StyledTitleGroup>

        {actionLabel && actionTo && (
          <StyledActionLink to={actionTo}>
            {actionLabel}
            <ArrowRight size={16} />
          </StyledActionLink>
        )}
      </StyledHeader>

      {isLoading ? (
        <MediaGridSkeleton count={5} />
      ) : (
        <MediaGrid items={items} />
      )}
    </StyledSection>
  );
}

export { MediaSection };
export type { IMediaSectionProps };
