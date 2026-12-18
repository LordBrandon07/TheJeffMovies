import styled from "styled-components";

import { colors, radius, spacing } from "@design/tokens";

const StyledBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background-color: ${colors.bgOverlay};
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.s200};
`;

const StyledDialog = styled.form`
  width: 100%;
  max-width: 500px;
  max-height: 92vh;
  overflow-y: auto;
  border-radius: ${radius.xl};
  background-color: ${colors.bgSecondary};
  border: 1px solid ${colors.borderStrong};
  padding: ${spacing.s300};
  display: flex;
  flex-direction: column;
  gap: ${spacing.s200};
  box-shadow: ${colors.cardShadow};
`;

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.s150};
`;

const StyledTitle = styled.h2`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${colors.textPrimary};
`;

const StyledCloseButton = styled.button`
  width: 34px;
  height: 34px;
  border-radius: ${radius.full};
  border: 1px solid ${colors.borderSubtle};
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
  }
`;

const StyledPreviewRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s200};
  padding: ${spacing.s150};
  border-radius: ${radius.lg};
  background-color: ${colors.bgPrimary};
  border: 1px solid ${colors.borderSubtle};
`;

const StyledUploadControls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

const StyledUploadButtons = styled.div`
  display: flex;
  gap: ${spacing.s075};
  flex-wrap: wrap;
`;

const StyledUploadButton = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textPrimary};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: ${colors.accentPrimary};
    color: ${colors.accentPrimary};
  }

  input {
    display: none;
  }
`;

const StyledResetPresetBtn = styled.button`
  padding: 7px 12px;
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderSubtle};
  background-color: transparent;
  color: ${colors.textMuted};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: ${colors.textPrimary};
  }
`;

const StyledHint = styled.span`
  font-size: 0.75rem;
  color: ${colors.textMuted};
`;

const StyledField = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.s075};
`;

const StyledLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 600;
  color: ${colors.textSecondary};
`;

const StyledInput = styled.input`
  width: 100%;
  padding: ${spacing.s150};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgPrimary};
  color: ${colors.textPrimary};
  font-size: 0.9375rem;

  &:focus {
    outline: none;
    border-color: ${colors.accentPrimary};
  }
`;

const StyledErrorText = styled.span`
  font-size: 0.8125rem;
  color: ${colors.dangerText};
`;

const StyledAvatarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${spacing.s100};
`;

const StyledAvatarOption = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: ${spacing.s100};
  border-radius: ${radius.md};
  cursor: pointer;
  background-color: ${({ $selected }) =>
    $selected ? colors.accentSoft : colors.bgPrimary};
  border: 2px solid
    ${({ $selected }) =>
      $selected ? colors.accentPrimary : colors.borderSubtle};
  color: ${({ $selected }) =>
    $selected ? colors.accentPrimary : colors.textSecondary};
  font-size: 0.75rem;
  font-weight: 600;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${colors.accentPrimary};
  }
`;

const StyledAvatarThumb = styled.img`
  width: 56px;
  height: 56px;
  border-radius: ${radius.full};
  object-fit: cover;
  display: block;
`;

const StyledFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.s100};
  margin-top: ${spacing.s050};
`;

const StyledCancelButton = styled.button`
  padding: ${spacing.s100} ${spacing.s200};
  border-radius: ${radius.md};
  border: 1px solid ${colors.borderStrong};
  background-color: ${colors.bgSurface};
  color: ${colors.textSecondary};
  font-weight: 600;
  cursor: pointer;
`;

const StyledSubmitButton = styled.button`
  padding: ${spacing.s100} ${spacing.s250};
  border-radius: ${radius.md};
  border: none;
  background-color: ${colors.accentPrimary};
  color: ${colors.accentTextOn};
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

export {
  StyledAvatarGrid,
  StyledAvatarOption,
  StyledAvatarThumb,
  StyledBackdrop,
  StyledCancelButton,
  StyledCloseButton,
  StyledDialog,
  StyledErrorText,
  StyledField,
  StyledFooter,
  StyledHeader,
  StyledHint,
  StyledInput,
  StyledLabel,
  StyledPreviewRow,
  StyledResetPresetBtn,
  StyledSubmitButton,
  StyledTitle,
  StyledUploadButton,
  StyledUploadButtons,
  StyledUploadControls,
};
