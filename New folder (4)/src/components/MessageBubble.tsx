import { Message } from "../types/chat";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const isError = message.isError;
  
  return (
    <div className={`flex items-start space-x-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-xs">AI</span>
        </div>
      )}
      
      <div className={`message-enter ${
        isUser 
          ? "bg-blue-600 text-white rounded-2xl rounded-br-sm" 
          : isError
          ? "bg-red-600 text-white rounded-2xl rounded-tl-sm"
          : "bg-gray-700 text-gray-100 rounded-2xl rounded-tl-sm"
      } px-4 py-3 max-w-xs lg:max-w-md`}>
        <p className="text-sm">{message.content}</p>
        <p className={`text-xs mt-1 ${isUser ? "text-blue-200" : isError ? "text-red-200" : "text-gray-400"}`}>
          {message.timestamp.toLocaleTimeString()}
        </p>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-bold text-xs">You</span>
        </div>
      )}
    </div>
  );
}