import logoSvg from "@assets/images/logo.svg";
import { labels } from "@i18n/labels";

import {
  StyledAccent,
  StyledBrandRow,
  StyledCard,
  StyledDescription,
  StyledPage,
  StyledSteps,
  StyledTitle,
} from "./styles";

function ClerkSetupScreen() {
  return (
    <StyledPage>
      <StyledCard>
        <StyledBrandRow>
          <img src={logoSvg} alt={labels.common.appName} />
          <span>
            The<StyledAccent>Jeff</StyledAccent>Movies
          </span>
        </StyledBrandRow>
        <StyledTitle>{labels.auth.setupTitle}</StyledTitle>
        <StyledDescription>{labels.auth.setupDescription}</StyledDescription>
        <StyledSteps>
          <li>{labels.auth.setupStep1}</li>
          <li>{labels.auth.setupStep2}</li>
          <li>{labels.auth.setupStep3}</li>
          <li>{labels.auth.setupStep4}</li>
        </StyledSteps>
      </StyledCard>
    </StyledPage>
  );
}

export { ClerkSetupScreen };
