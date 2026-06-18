import { useState } from "react";
import { RotateCcw, Loader2, Send } from "lucide-react";
import MessageBubble from "./components/MessageBubble.jsx";
import {
  startConsultation,
  continueConsultation,
} from "../../services/chatBotApi.js";

function ChatBotPage() {
  const [answer, setAnswer] = useState("");
  const [allMessages, setAllMessages] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const userResponseCount = allMessages.filter(
    (message) => message.role === "user",
  ).length;

  const handleStart = async (event) => {
    event.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      const response = await startConsultation("yes");
      setAllMessages(
        response.allMessages.map((msg, i) => ({
          id: msg.id ?? `msg-start-${i}`,
          ...msg,
        })),
      );
      setAnswer("");
      setIsComplete(false);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!answer.trim() || isComplete) {
      return;
    }

    const nextMessages = [
      ...allMessages,
      {
        id: `msg-${Date.now()}-${Math.random()}`,
        role: "user",
        content: answer.trim(),
      },
    ];

    setAllMessages(nextMessages);
    setAnswer("");
    setIsLoading(true);
    setError("");

    try {
      const response = await continueConsultation({
        optIn: "yes",
        allMessages: nextMessages,
        answeredQuestionCount: userResponseCount,
      });

      setAllMessages([
        ...nextMessages,
        {
          id: `msg-${Date.now()}-${Math.random()}`,
          role: "consultant",
          content: response.message,
        },
      ]);
      setIsComplete(response.isComplete);
    } catch (apiError) {
      setError(apiError.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAllMessages([]);
    setAnswer("");
    setError("");
    setIsComplete(false);
  };

  return (
    <section className="consultation-panel" aria-label="Insurance consultation">
      <header className="panel-header">
        <div className="bot-title">
          <h1>Tina - Insurance Consultant</h1>
        </div>
        <button className="reset-button" type="button" onClick={handleReset}>
          <RotateCcw size={18} />
          <span>Reset</span>
        </button>
      </header>

      {allMessages.length === 0 && (
        <form className="start-row" onSubmit={handleStart}>
          <p>Ready to get insurance recommendations tailored for you?</p>
          <button className="start-button" type="submit" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="spin" size={18} />
            ) : (
              <span>Start Consultation</span>
            )}
          </button>
        </form>
      )}

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      {allMessages.length > 0 && (
        <div className="progress-row">
          {isComplete
            ? "Consultation complete"
            : `${userResponseCount}/5 responses`}
        </div>
      )}

      <div className="conversation" aria-live="polite">
        {allMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="message message-consultant">
            <div className="message-content">
              <p>
                <Loader2 className="spin inline-loader" size={16} />
                Thinking...
              </p>
            </div>
          </div>
        )}
      </div>

      {allMessages.length > 0 && (
        <form className="answer-row" onSubmit={handleSubmit}>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={
              isComplete ? "Consultation complete" : "Type your answer"
            }
            disabled={isLoading || isComplete}
            rows={4}
          />
          <button
            type="submit"
            disabled={isLoading || isComplete || !answer.trim()}
          >
            <Send size={18} />
            <span>Submit</span>
          </button>
        </form>
      )}
    </section>
  );
}

export default ChatBotPage;
