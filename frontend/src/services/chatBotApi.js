const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export async function startConsultation(optIn) {
  return postJson("/api/interview/start", { optIn });
}

export async function continueConsultation({ optIn, allMessages, answeredQuestionCount }) {
  return postJson("/api/interview/respond", { optIn, allMessages, answeredQuestionCount });
}

async function postJson(path, payload) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }

  return data;
}
