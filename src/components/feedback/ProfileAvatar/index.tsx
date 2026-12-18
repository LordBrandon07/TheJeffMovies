import type { AvatarType } from "@ptypes/profile.types";
import { getAvatarById } from "@utils/formatters";

import { StyledAvatarFrame, StyledAvatarImg } from "./styles";

interface IProfileAvatarProps {
  name: string;
  avatarType?: AvatarType;
  avatarId?: string;
  avatarDataUrl?: string | null;
  size?: number;
  bordered?: boolean;
}

function ProfileAvatar({
  name,
  avatarType = "preset",
  avatarId = "avatar1",
  avatarDataUrl = null,
  size = 40,
  bordered = false,
}: IProfileAvatarProps) {
  const preset = getAvatarById(avatarId);
  const src =
    avatarType === "custom" && avatarDataUrl ? avatarDataUrl : preset.imageSrc;

  return (
    <StyledAvatarFrame $size={size} $bordered={bordered}>
      <StyledAvatarImg src={src} alt={name} />
    </StyledAvatarFrame>
  );
}

export { ProfileAvatar };
export type { IProfileAvatarProps };
