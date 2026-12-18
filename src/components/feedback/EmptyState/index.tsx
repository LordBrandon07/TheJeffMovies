import type { ReactNode } from "react";

import {
  StyledActionButton,
  StyledDescription,
  StyledEmptyState,
  StyledIconCircle,
  StyledTitle,
} from "./styles";

interface IEmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: IEmptyStateProps) {
  return (
    <StyledEmptyState>
      <StyledIconCircle>{icon}</StyledIconCircle>
      <StyledTitle>{title}</StyledTitle>
      <StyledDescription>{description}</StyledDescription>
      {actionLabel && onAction && (
        <StyledActionButton type="button" onClick={onAction}>
          {actionLabel}
        </StyledActionButton>
      )}
    </StyledEmptyState>
  );
}

export { EmptyState };
export type { IEmptyStateProps };
