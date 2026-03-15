import { Message } from "../types/chat";
import { MessageBubble } from "./MessageBubble";

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  isSimulation: boolean;
}

export function MessageList({ messages, isTyping, isSimulation }: MessageListProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      
      {isTyping && (
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xs">AI</span>
          </div>
          <div className="bg-gray-700 rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      )}
      
      {messages.length === 0 && !isTyping && (
        <div className="text-center text-gray-400 mt-20">
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💬</span>
          </div>
          <p className="text-lg font-medium">Welcome to Gemini Chat</p>
          <p className="text-sm mt-1">Start a conversation by typing a message below</p>
          {isSimulation && (
            <p className="text-xs mt-2 text-amber-400">Simulation mode - Add API key for real responses</p>
          )}
        </div>
      )}
    </div>
  );
}