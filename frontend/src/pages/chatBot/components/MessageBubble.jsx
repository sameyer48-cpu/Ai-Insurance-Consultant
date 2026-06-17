import { User, MessageCircle } from "lucide-react";

function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`message ${isUser ? "message-user" : "message-consultant"}`}
    >
      {!isUser && (
        <div className="message-icon" aria-hidden="true">
          <MessageCircle size={18} />
        </div>
      )}
      <div className="message-content">
        <span className="message-label">{isUser ? "You" : "Tina"}</span>
        <p>{message.content}</p>
      </div>
      {isUser && (
        <div className="message-icon" aria-hidden="true">
          <User size={18} />
        </div>
      )}
    </div>
  );
}

export default MessageBubble;
