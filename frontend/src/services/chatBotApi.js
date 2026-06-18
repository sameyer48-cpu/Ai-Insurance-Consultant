const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://backend:3000";

console.log("API_BASE_URL:", API_BASE_URL);

export async function startConsultation(optIn) {
  console.log("Starting consultation with optIn:", optIn);
  return postJson("/api/consultation/start", { optIn });
}

export async function continueConsultation({ optIn, allMessages, answeredQuestionCount }) {
  console.log("Continuing consultation");
  return postJson("/api/consultation/respond", { optIn, allMessages, answeredQuestionCount });
}

async function postJson(path, payload) {
  const url = `${API_BASE_URL}${path}`;
  console.log("Fetching:", url);
  
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log("Response status:", response.status);
    
    const data = await response.json();
    console.log("Response data:", data);

    if (!response.ok) {
      throw new Error(data.error || "Request failed.");
    }

    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    throw error;
  }
}
