import { generateConsultationResponse } from "./claudeService.js";

const REQUIRED_QUESTION_COUNT = 5;

export const STARTING_QUESTION =
  "I'm Tina from Turners, I help you to choose the right insurance policy. May I ask you a few personal questions to make sure I recommend the best policy for you?";

export function startConsultation(optIn) {
  return {
    optIn,
    isComplete: false,
    allMessages: [
      {
        role: "consultant",
        content: STARTING_QUESTION,
      },
    ],
  };
}

export async function continueConsultation({
  optIn,
  allMessages,
  answeredQuestionCount,
}) {
  return await generateConsultationResponse({
    optIn,
    allMessages,
    answeredRequiredQuestions: REQUIRED_QUESTION_COUNT,
    answeredQuestionCount,
  });
}
