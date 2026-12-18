import type { MediaType } from "@enums/media";
import type {
  ICommunityState,
  IGlobalRatingSummary,
  IMediaSnapshot,
} from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

async function apiRequest<T>(
  url: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  const payload = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & T;

  if (!response.ok) {
    throw new Error(payload.error || `Error HTTP ${response.status}`);
  }

  return payload;
}

function fetchCommunityState(): Promise<ICommunityState> {
  return apiRequest<ICommunityState>("/api/state", { method: "GET" });
}

function migrateLegacyStorage(body: {
  profiles: IProfile[];
  collections: Record<string, Record<string, object>>;
}): Promise<ICommunityState> {
  return apiRequest<ICommunityState>("/api/migrate", {
    method: "POST",
    body: JSON.stringify(body),
  });
}

function createProfileApi(
  input: IProfileInput,
): Promise<{ profile: IProfile; state: ICommunityState }> {
  return apiRequest<{ profile: IProfile; state: ICommunityState }>(
    "/api/profiles",
    {
      method: "POST",
      body: JSON.stringify(input),
    },
  );
}

function updateProfileApi(
  id: string,
  input: IProfileInput,
): Promise<{ profile: IProfile; state: ICommunityState }> {
  return apiRequest<{ profile: IProfile; state: ICommunityState }>(
    `/api/profiles/${encodeURIComponent(id)}`,
    {
      method: "PUT",
      body: JSON.stringify(input),
    },
  );
}

function deleteProfileApi(id: string): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/profiles/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );
}

function markWatchedApi(
  profileId: string,
  media: IMediaSnapshot,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>("/api/watched", {
    method: "POST",
    body: JSON.stringify({ profileId, media }),
  });
}

function removeWatchedApi(
  profileId: string,
  mediaType: MediaType,
  mediaId: number,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/watched/${mediaType}/${mediaId}?profileId=${encodeURIComponent(profileId)}`,
    { method: "DELETE" },
  );
}

function upsertRatingApi(params: {
  profileId: string;
  media: IMediaSnapshot;
  rating: number;
  comment?: string;
}): Promise<{ globalRating: IGlobalRatingSummary; state: ICommunityState }> {
  return apiRequest<{
    globalRating: IGlobalRatingSummary;
    state: ICommunityState;
  }>("/api/ratings", {
    method: "PUT",
    body: JSON.stringify(params),
  });
}

function deleteRatingApi(
  profileId: string,
  mediaType: MediaType,
  mediaId: number,
): Promise<{ globalRating: IGlobalRatingSummary; state: ICommunityState }> {
  return apiRequest<{
    globalRating: IGlobalRatingSummary;
    state: ICommunityState;
  }>(
    `/api/ratings/${mediaType}/${mediaId}?profileId=${encodeURIComponent(profileId)}`,
    { method: "DELETE" },
  );
}

function createCommentApi(
  profileId: string,
  media: IMediaSnapshot,
  text: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>("/api/comments", {
    method: "POST",
    body: JSON.stringify({ profileId, media, text }),
  });
}

function updateCommentApi(
  commentId: string,
  profileId: string,
  text: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/comments/${encodeURIComponent(commentId)}`,
    {
      method: "PUT",
      body: JSON.stringify({ profileId, text }),
    },
  );
}

function deleteCommentApi(
  commentId: string,
  profileId: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/comments/${encodeURIComponent(commentId)}?profileId=${encodeURIComponent(profileId)}`,
    { method: "DELETE" },
  );
}

export {
  createCommentApi,
  createProfileApi,
  deleteCommentApi,
  deleteProfileApi,
  deleteRatingApi,
  fetchCommunityState,
  markWatchedApi,
  migrateLegacyStorage,
  removeWatchedApi,
  updateCommentApi,
  updateProfileApi,
  upsertRatingApi,
};
