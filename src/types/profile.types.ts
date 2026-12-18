type AvatarType = "preset" | "custom";

interface IAvatarPreset {
  id: string;
  label: string;
  imageSrc: string;
}

interface IProfile {
  id: string;
  name: string;
  avatarType: AvatarType;
  avatarId: string;
  avatarDataUrl: string | null;
  createdAt: string;
}

interface IProfileInput {
  name: string;
  avatarType: AvatarType;
  avatarId: string;
  avatarDataUrl: string | null;
}

export type { AvatarType, IAvatarPreset, IProfile, IProfileInput };
