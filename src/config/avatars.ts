import type { IAvatarPreset } from "@ptypes/profile.types";

const avatarPresets: IAvatarPreset[] = [
  {
    id: "clapper",
    label: "Claqueta",
    emoji: "🎬",
    gradient: "linear-gradient(135deg, #f5b301 0%, #ea580c 100%)",
  },
  {
    id: "popcorn",
    label: "Crispetas",
    emoji: "🍿",
    gradient: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)",
  },
  {
    id: "projector",
    label: "Proyector",
    emoji: "📽️",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
  },
  {
    id: "star",
    label: "Estrella",
    emoji: "⭐",
    gradient: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
  },
  {
    id: "ticket",
    label: "Entrada",
    emoji: "🎟️",
    gradient: "linear-gradient(135deg, #a855f7 0%, #6366f1 100%)",
  },
  {
    id: "masks",
    label: "Drama",
    emoji: "🎭",
    gradient: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
  },
  {
    id: "camera",
    label: "Cámara",
    emoji: "🎥",
    gradient: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
  },
  {
    id: "crown",
    label: "VIP",
    emoji: "👑",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
  },
];

export { avatarPresets };
