const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://backend:3000";

console.log("API_BASE_URL:", API_BASE_URL);

export async function startConsultation(optIn) {
  return postJson("/api/consultation/start", { optIn });
}

export async function continueConsultation({
  optIn,
  allMessages,
  answeredQuestionCount,
}) {
  return postJson("/api/consultation/respond", {
    optIn,
    allMessages,
    answeredQuestionCount,
  });
}

async function postJson(path, payload) {
  const url = `${API_BASE_URL}${path}`;

  try {
    const response = await fetch(url, {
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
  } catch (error) {
    throw error;
  }
}
