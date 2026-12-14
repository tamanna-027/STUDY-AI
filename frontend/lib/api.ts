
const API_BASE_URL = "http://127.0.0.1:8000";

async function handleResponse(response: Response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.detail || data.message || "Something went wrong. Please try again."
    );
  }

  return data;
}

function getAuthHeaders(): HeadersInit {
  const token =
    typeof window !== "undefined"
      ? sessionStorage.getItem("access_token")
      : null;

  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function loginUser(email: string, password: string) {
  const formData = new URLSearchParams();
  formData.append("username", email);
  formData.append("password", password);

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData.toString(),
  });

  return handleResponse(response);
}

export async function getCurrentUser(token: string) {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return handleResponse(response);
}

export async function processVideo(videoId: string) {
  const response = await fetch(
    `${API_BASE_URL}/videos/process?video_id=${encodeURIComponent(videoId)}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
    }
  );

  return handleResponse(response);
}

export async function askQuestion(videoId: string, question: string) {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({
      video_id: videoId,
      question,
    }),
  });

  return handleResponse(response);
}

export async function uploadVideo(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/videos/upload`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: formData,
  });

  return handleResponse(response);
}

export async function getVideos() {
  const response = await fetch(`${API_BASE_URL}/videos`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
}

export async function deleteVideo(videoId: string) {
  const response = await fetch(
    `${API_BASE_URL}/videos/${encodeURIComponent(videoId)}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );

  return handleResponse(response);
}


export async function sendGeneralMessage(
  question: string,
  conversationHistory: { role: "user" | "assistant"; content: string }[] = []
) {
  const response = await fetch(`${API_BASE_URL}/chat/general`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...getAuthHeaders(),
    },
    body: JSON.stringify({
      question,
      conversation_history: conversationHistory,
    }),
  });

  return handleResponse(response);
}
