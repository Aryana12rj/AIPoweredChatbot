import { useState, useEffect } from "react";
import { ChatHeader } from "./components/ChatHeader";
import { MessageList } from "./components/MessageList";
import { ChatInput } from "./components/ChatInput";
import { ApiKeyModal } from "./components/ApiKeyModal";
import { useChat } from "./hooks/useChat";

function App() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [isSimulationMode, setIsSimulationMode] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);
  const { messages, sendMessage, clearMessages, isTyping } = useChat();

  useEffect(() => {
    const savedApiKey = localStorage.getItem("gemini-api-key");
    if (savedApiKey && savedApiKey.length >= 10) {
      setApiKey(savedApiKey);
      setIsSimulationMode(false);
    } else {
      setShowApiKeyModal(true);
      setIsSimulationMode(true);
    }
  }, []);

  const handleApiKeySubmit = (key: string) => {
    if (key && key.length >= 10) {
      localStorage.setItem("gemini-api-key", key);
      setApiKey(key);
      setIsSimulationMode(false);
      setApiError(null);
    } else {
      localStorage.removeItem("gemini-api-key");
      setIsSimulationMode(true);
    }
    setShowApiKeyModal(false);
  };

  const handleApiKeyCancel = () => {
    if (!apiKey || apiKey.length < 10) {
      setIsSimulationMode(true);
    }
    setShowApiKeyModal(false);
  };

  const handleSendMessage = async (message: string) => {
    if (!apiKey || apiKey.length < 10) {
      setShowApiKeyModal(true);
      return;
    }
    
    try {
      await sendMessage(message, apiKey);
      setApiError(null);
    } catch (error) {
      setApiError(error instanceof Error ? error.message : 'API request failed');
      setIsSimulationMode(true);
    }
  };

  const handleClearChat = () => {
    clearMessages();
    setApiError(null);
  };

  const handleManageApiKey = () => {
    setShowApiKeyModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      <ChatHeader 
        onClearChat={handleClearChat}
        onManageApiKey={handleManageApiKey}
      />
      
      {apiError && (
        <div className="bg-red-600 text-white p-3 text-center text-sm">
          ❌ API Error: {apiError}. Falling back to simulation mode.
        </div>
      )}
      
      {isSimulationMode && !apiError && (
        <div className="bg-amber-600 text-white p-3 text-center text-sm">
          🔄 Simulation Mode: Using demo responses. Enter a valid API key for real Gemini API access.
        </div>
      )}
      
      {!isSimulationMode && (
        <div className="bg-green-600 text-white p-3 text-center text-sm">
          ✅ Connected: Using real Gemini API with your API key
        </div>
      )}
      
      <div className="flex-1 overflow-hidden">
        <MessageList 
          messages={messages} 
          isTyping={isTyping}
          isSimulation={isSimulationMode}
        />
      </div>

      <ChatInput
        onSendMessage={handleSendMessage}
        onClearChat={handleClearChat}
        isTyping={isTyping}
      />

      <ApiKeyModal
        isOpen={showApiKeyModal}
        onSubmit={handleApiKeySubmit}
        onCancel={handleApiKeyCancel}
        initialApiKey={apiKey}
      />
    </div>
  );
}

export default App;