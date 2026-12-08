const API_BASE = "/api";

async function apiRequest(path, options = {}) {
  const { bodyJson, headers, ...rest } = options;
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(headers ?? {}),
      },
      body: bodyJson !== undefined ? JSON.stringify(bodyJson) : rest.body,
      ...rest,
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        "Cannot reach the Inkline server. Restart both dev servers and make sure the API is running on http://localhost:3001.",
      );
    }
    throw error;
  }

  if (!response.ok) {
    let message = "Something went wrong.";

    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      try {
        const payload = await response.json();
        if (payload.message) {
          message = payload.message;
        }
      } catch {
        // Keep the fallback message when the response body is invalid JSON.
      }
    } else {
      try {
        const text = await response.text();
        if (/proxy error|econnrefused|localhost:3001/i.test(text)) {
          message =
            "Cannot reach the Inkline server. Restart both dev servers and make sure the API is running on http://localhost:3001.";
        } else if (response.status >= 500) {
          message = "The Inkline server returned an unexpected response. Restart the backend and try again.";
        }
      } catch {
        // Keep the fallback message when the response body is empty or unreadable.
      }
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined;
  }

  return await response.json();
}

export function getSession() {
  return apiRequest("/auth/session");
}

export function signUp(payload) {
  return apiRequest("/auth/signup", {
    method: "POST",
    bodyJson: payload,
  });
}

export function signIn(payload) {
  return apiRequest("/auth/login", {
    method: "POST",
    bodyJson: payload,
  });
}

export function signOut() {
  return apiRequest("/auth/logout", { method: "POST" });
}

export function resendVerification(payload) {
  return apiRequest("/auth/resend-verification", {
    method: "POST",
    bodyJson: payload,
  });
}

export function listPublicStories(limit) {
  const query = typeof limit === "number" ? `?limit=${limit}` : "";
  return apiRequest(`/public/stories${query}`);
}

export function getPublicStory(slug) {
  return apiRequest(`/public/stories/${slug}`);
}

export function listThemeStories(slug) {
  return apiRequest(`/public/themes/${slug}`);
}

export function listThemes() {
  return apiRequest("/themes");
}

export function listPrompts() {
  return apiRequest("/prompts");
}

export function getDashboardData() {
  return apiRequest("/app/dashboard");
}

export function createStory(payload) {
  return apiRequest("/stories", {
    method: "POST",
    bodyJson: payload,
  });
}

export function getEditorStory(id) {
  return apiRequest("/stories/" + id);
}

export function updateStory(id, payload) {
  return apiRequest("/stories/" + id, {
    method: "PATCH",
    bodyJson: payload,
  });
}

export function publishStory(id) {
  return apiRequest("/stories/" + id + "/publish", {
    method: "POST",
  });
}

export function archiveStory(id) {
  return apiRequest("/stories/" + id + "/archive", {
    method: "POST",
  });
}

export function restoreStory(id) {
  return apiRequest("/stories/" + id + "/restore", {
    method: "POST",
  });
}

export function deleteStory(id) {
  return apiRequest("/stories/" + id, { method: "DELETE" });
}

export function listUserStories(status) {
  return apiRequest(`/stories?status=${status}`);
}

export function getReadingList() {
  return apiRequest("/app/reading-list");
}

export function saveStoryToReadingList(storyId) {
  return apiRequest("/app/reading-list", {
    method: "POST",
    bodyJson: { storyId },
  });
}

export function removeStoryFromReadingList(storyId) {
  return apiRequest("/app/reading-list/" + storyId, {
    method: "DELETE",
  });
}

export function listNotifications() {
  return apiRequest("/app/notifications");
}

export function markNotificationsRead() {
  return apiRequest("/app/notifications/read", { method: "POST" });
}

export function getProfile() {
  return apiRequest("/app/profile");
}

export function updateProfile(payload) {
  return apiRequest("/app/profile", {
    method: "PATCH",
    bodyJson: payload,
  });
}

export function addComment(slug, body) {
  return apiRequest(`/public/stories/${slug}/comments`, {
    method: "POST",
    bodyJson: { body },
  });
}

export function deleteComment(commentId) {
  return apiRequest("/comments/" + commentId, {
    method: "DELETE",
  });
}
