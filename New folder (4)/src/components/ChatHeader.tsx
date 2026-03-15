import { Trash2, Settings } from "lucide-react";

interface ChatHeaderProps {
  onClearChat: () => void;
  onManageApiKey: () => void;
}

export function ChatHeader({ onClearChat, onManageApiKey }: ChatHeaderProps) {
  return (
    <header className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">AI</span>
        </div>
        <h1 className="text-xl font-bold text-white">Gemini Chat</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        <button
          onClick={onClearChat}
          className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors"
          title="Clear chat"
        >
          <Trash2 size={20} />
        </button>
        
        <button
          onClick={onManageApiKey}
          className="p-2 text-gray-400 hover:text-gray-200 hover:bg-gray-700 rounded-lg transition-colors"
          title="API Settings"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}