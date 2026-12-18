import { avatarPresets } from "@config/avatars";
import type { IAvatarPreset } from "@ptypes/profile.types";

function formatRuntime(minutes: number | null): string {
  if (!minutes || minutes <= 0) {
    return "Sin duración";
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) {
    return `${mins} min`;
  }
  if (mins === 0) {
    return `${hours} h`;
  }
  return `${hours} h ${mins} min`;
}

function formatReleaseDate(dateStr: string): string {
  if (!dateStr) {
    return "Fecha desconocida";
  }
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return dateStr;
  }
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function formatShortDate(isoDate: string | null): string {
  if (!isoDate) {
    return "";
  }
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function getRatingTone(rating: number): "high" | "medium" | "low" {
  if (rating >= 8) {
    return "high";
  }
  if (rating >= 5) {
    return "medium";
  }
  return "low";
}

function getAvatarById(avatarId: string): IAvatarPreset {
  return (
    avatarPresets.find((preset) => preset.id === avatarId) ?? avatarPresets[0]
  );
}

export {
  formatReleaseDate,
  formatRuntime,
  formatShortDate,
  getAvatarById,
  getRatingTone,
};
