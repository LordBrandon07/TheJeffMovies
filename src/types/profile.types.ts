interface IAvatarPreset {
  id: string;
  label: string;
  emoji: string;
  gradient: string;
}

interface IProfile {
  id: string;
  name: string;
  avatarId: string;
  createdAt: string;
}

interface IProfileInput {
  name: string;
  avatarId: string;
}

export type { IAvatarPreset, IProfile, IProfileInput };
