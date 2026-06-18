import {
  continueConsultation,
  startConsultation,
} from "../services/aiConsultationService.js";

// Helper function validates opt-in response and returns it or sends error response
function validateOptIn(req, res) {
  const rawOptIn = req.body?.optIn;
  const optIn = rawOptIn?.trim().toLowerCase();

  if (!optIn) {
    res.status(400).json({ error: "Opt-in is required for the consultation." });
    return null;
  }

  if (optIn === "no") {
    res
      .status(400)
      .json({ error: "Opt-in you have chosen not to participate." });
    return null;
  }

  if (!optIn.startsWith("yes") && optIn !== "yeah") {
    res.status(400).json({ error: "Opt-in is required for the consultation." });
    return null;
  }

  return optIn;
}

export function handleStartConsultation(req, res) {
  const optIn = validateOptIn(req, res);

  if (!optIn) {
    return;
  }

  return res.json(startConsultation(optIn));
}

export async function respondToConsultation(req, res) {
  try {
    const optIn = validateOptIn(req, res);
    const { allMessages, answeredQuestionCount } = req.body;

    if (!optIn) {
      return;
    }

    if (!Array.isArray(allMessages) || allMessages.length === 0) {
      return res
        .status(400)
        .json({ error: "Conversation messages are required." });
    }

    const consultationResponse = await continueConsultation({
      optIn,
      allMessages,
      answeredQuestionCount,
    });

    return res.json({
      optIn,
      message: consultationResponse.message,
      allMessages: [
        ...allMessages,
        {
          role: "consultant",
          content: consultationResponse.message,
        },
      ],
      isComplete: consultationResponse.isComplete,
    });
  } catch (error) {
    console.error("Consultation error:", error.message);

    if (error?.message?.includes("Anthropic API key")) {
      return res.status(503).json({ error: error.message });
    }

    if (error?.status) {
      return res
        .status(error.status)
        .json({ error: `API Error: ${error.message}` });
    }

    return res.status(500).json({
      error: `Could not generate consultation response: ${error.message}`,
    });
  }
}
