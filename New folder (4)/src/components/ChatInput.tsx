import { useState } from "react";
import { Send, Trash2 } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onClearChat: () => void;
  isTyping: boolean;
}

export function ChatInput({ onSendMessage, onClearChat, isTyping }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isTyping) {
      onSendMessage(message.trim());
      setMessage("");
    }
  };

  return (
    <div className="bg-gray-800 border-t border-gray-700 p-4">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isTyping ? "AI is typing..." : "Ask anything..."}
          disabled={isTyping}
          className="flex-1 bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
        
        <button
          type="submit"
          disabled={!message.trim() || isTyping}
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          title="Send message"
        >
          <Send size={20} />
        </button>
        
        <button
          type="button"
          onClick={onClearChat}
          className="bg-gray-600 hover:bg-gray-700 text-white p-3 rounded-lg transition-colors"
          title="Clear chat"
        >
          <Trash2 size={20} />
        </button>
      </form>
      
      <div className="mt-2 text-xs text-gray-400 text-center">
        Press Enter to send • Shift+Enter for new line
      </div>
    </div>
  );
}