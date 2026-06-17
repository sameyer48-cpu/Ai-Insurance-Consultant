import Anthropic from "@anthropic-ai/sdk";
import { config } from "../config/env.js";
import { buildInterviewPrompt as buildaiConsultationPrompt } from "../prompts/aiConsultantPrompt.js";

const anthropic = config.anthropicApiKey
  ? new Anthropic(config.anthropicApiKey)
  : null;

// Extracts plain text content from Claude API response
function extractText(response) {
  return response.content
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("\n")
    .trim();
}

// Parses Claude's text response into a structured object
function parseClaudeResponse(text) {
  const cleanedText = text
    .replace(/^```json/i, "")
    .replace(/^```/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleanedText);
  } catch {
    return {
      message: cleanedText,
      isComplete: false,
      feedback: "",
    };
  }
}

export async function generateConsultationResponse({
  optIn,
  allMessages,
  answeredRequiredQuestions,
  answeredQuestionCount,
}) {
  if (!anthropic) {
    const nextMessage = (answeredQuestionCount ?? 0) + 1;
    const isComplete = nextMessage >= answeredRequiredQuestions;

    if (isComplete) {
      return {
        message: `Thank you for answering all the questions. Based on your answers, I recommend the following insurance products: [Product Recommendations]. These products are suitable for you because [Reasons for Recommendations].`,
        isComplete: true,
        questionCount: nextMessage,
        feedback:
          "Your answers were very helpful in determining the best insurance options for you.",
      };
    } else {
      return {
        message: `This is a mock response. You have answered ${nextMessage} questions so far. Please answer more questions to get a final recommendation.`,
        isComplete: false,
        questionCount: nextMessage,
        feedback: "",
      };
    }
  }

  try {
    const prompt = buildaiConsultationPrompt({
      allMessages,
      answeredRequiredQuestions,
      answeredQuestionCount,
    });

    const response = await anthropic.messages.create({
      model: config.claudeModel,
      max_tokens: 900,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return parseClaudeResponse(extractText(response));
  } catch (error) {
    console.error("Claude API error:", error.message);
    throw error;
  }
}
