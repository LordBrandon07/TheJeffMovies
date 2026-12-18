import type { MediaType } from "@enums/media";
import type {
  ICommunityState,
  IGlobalRatingSummary,
  IMediaSnapshot,
} from "@ptypes/collection.types";
import type { IProfile, IProfileInput } from "@ptypes/profile.types";

async function apiRequest<T>(
  url: string,
  token: string | null,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const payload = (await response.json().catch(() => ({}))) as {
    error?: string;
  } & T;

  if (!response.ok) {
    throw new Error(payload.error || `Error HTTP ${response.status}`);
  }

  return payload;
}

function fetchCommunityState(token: string | null): Promise<ICommunityState> {
  return apiRequest<ICommunityState>("/api/state", token, { method: "GET" });
}

function syncMyProfileApi(
  token: string | null,
  initialName: string,
): Promise<{ profile: IProfile; state: ICommunityState }> {
  return apiRequest<{ profile: IProfile; state: ICommunityState }>(
    "/api/me/sync",
    token,
    {
      method: "POST",
      body: JSON.stringify({ name: initialName }),
    },
  );
}

function updateMyProfileApi(
  token: string | null,
  input: IProfileInput,
): Promise<{ profile: IProfile; state: ICommunityState }> {
  return apiRequest<{ profile: IProfile; state: ICommunityState }>(
    "/api/me/profile",
    token,
    {
      method: "PUT",
      body: JSON.stringify(input),
    },
  );
}

function markWatchedApi(
  token: string | null,
  media: IMediaSnapshot,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>("/api/watched", token, {
    method: "POST",
    body: JSON.stringify({ media }),
  });
}

function addToWatchlistApi(
  token: string | null,
  media: IMediaSnapshot,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>("/api/watchlist", token, {
    method: "POST",
    body: JSON.stringify({ media }),
  });
}

function removeFromWatchlistApi(
  token: string | null,
  mediaType: MediaType,
  mediaId: number,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/watchlist/${mediaType}/${mediaId}`,
    token,
    { method: "DELETE" },
  );
}

function removeWatchedApi(
  token: string | null,
  mediaType: MediaType,
  mediaId: number,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/watched/${mediaType}/${mediaId}`,
    token,
    { method: "DELETE" },
  );
}

function upsertRatingApi(
  token: string | null,
  params: {
    media: IMediaSnapshot;
    rating: number;
    comment?: string;
  },
): Promise<{ globalRating: IGlobalRatingSummary; state: ICommunityState }> {
  return apiRequest<{
    globalRating: IGlobalRatingSummary;
    state: ICommunityState;
  }>("/api/ratings", token, {
    method: "PUT",
    body: JSON.stringify(params),
  });
}

function deleteRatingApi(
  token: string | null,
  mediaType: MediaType,
  mediaId: number,
): Promise<{ globalRating: IGlobalRatingSummary; state: ICommunityState }> {
  return apiRequest<{
    globalRating: IGlobalRatingSummary;
    state: ICommunityState;
  }>(`/api/ratings/${mediaType}/${mediaId}`, token, { method: "DELETE" });
}

function createCommentApi(
  token: string | null,
  media: IMediaSnapshot,
  text: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>("/api/comments", token, {
    method: "POST",
    body: JSON.stringify({ media, text }),
  });
}

function updateCommentApi(
  token: string | null,
  commentId: string,
  text: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/comments/${encodeURIComponent(commentId)}`,
    token,
    {
      method: "PUT",
      body: JSON.stringify({ text }),
    },
  );
}

function deleteCommentApi(
  token: string | null,
  commentId: string,
): Promise<{ state: ICommunityState }> {
  return apiRequest<{ state: ICommunityState }>(
    `/api/comments/${encodeURIComponent(commentId)}`,
    token,
    { method: "DELETE" },
  );
}

export {
  addToWatchlistApi,
  createCommentApi,
  deleteCommentApi,
  deleteRatingApi,
  fetchCommunityState,
  markWatchedApi,
  removeFromWatchlistApi,
  removeWatchedApi,
  syncMyProfileApi,
  updateCommentApi,
  updateMyProfileApi,
  upsertRatingApi,
};
