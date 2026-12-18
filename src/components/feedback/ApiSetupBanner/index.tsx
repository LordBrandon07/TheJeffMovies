import { KeyRound } from "lucide-react";

import { labels } from "@i18n/labels";

import {
  StyledBanner,
  StyledDescription,
  StyledHeader,
  StyledNote,
  StyledSteps,
  StyledTitle,
} from "./styles";

function ApiSetupBanner() {
  return (
    <StyledBanner>
      <StyledHeader>
        <KeyRound size={22} />
        <StyledTitle>{labels.errors.apiNotConfiguredTitle}</StyledTitle>
      </StyledHeader>
      <StyledDescription>
        {labels.errors.apiNotConfiguredDescription}
      </StyledDescription>
      <StyledSteps>
        <li>{labels.errors.apiSetupStep1}</li>
        <li>{labels.errors.apiSetupStep2}</li>
        <li>{labels.errors.apiSetupStep3}</li>
      </StyledSteps>
      <StyledNote>{labels.errors.apiSetupNote}</StyledNote>
    </StyledBanner>
  );
}

export { ApiSetupBanner };
