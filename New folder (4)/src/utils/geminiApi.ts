export interface GeminiError {
  error?: {
    message: string;
    code: number;
    status: string;
  };
}

const simulatedResponses: { [key: string]: string } = {
  "who is president of india": "The current President of India is Droupadi Murmu. She was elected as the 15th President of India in July 2022 and is the first tribal woman to hold this office.",
  "prime minister of india": "The current Prime Minister of India is Narendra Modi. He has been serving as the Prime Minister since May 2014 and is the leader of the Bharatiya Janata Party (BJP).",
  "capital of india": "The capital of India is New Delhi. It serves as the administrative, political, and cultural center of the country.",
  "population of india": "India has a population of approximately 1.4 billion people, making it the second most populous country in the world after China.",
  "currency of india": "The currency of India is the Indian Rupee (INR), represented by the symbol ₹.",
  "hello": "Hello! How can I assist you today?",
  "hi": "Hi there! What would you like to know?",
  "how are you": "I'm just a computer program, but I'm functioning well! How can I help you?",
  "what is your name": "I'm an AI assistant powered by Google's Gemini technology. You can call me Gemini Chat!",
  "thank you": "You're welcome! Is there anything else you'd like to know?"
};

export async function sendToGeminiAPI(userMessage: string, apiKey: string): Promise<string> {
  if (apiKey === "simulation" || !apiKey || apiKey.length < 10) {
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700));
    
    const lowerCaseMessage = userMessage.toLowerCase().trim();
    
    if (simulatedResponses[lowerCaseMessage]) {
      return simulatedResponses[lowerCaseMessage];
    }
    
    for (const [key, response] of Object.entries(simulatedResponses)) {
      if (lowerCaseMessage.includes(key)) {
        return response;
      }
    }
    
    return `Thank you for your message! I understand you're asking about "${userMessage}". ` +
           `This is an interesting topic - I'd be happy to discuss this further and provide more insights.`;
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: userMessage
          }]
        }]
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }

    const data = await response.json();
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!responseText) {
      throw new Error('No response text received from Gemini API');
    }

    return responseText;

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    const lowerCaseMessage = userMessage.toLowerCase().trim();
    if (simulatedResponses[lowerCaseMessage]) {
      return simulatedResponses[lowerCaseMessage];
    }
    
    throw new Error(error instanceof Error ? error.message : 'Failed to get response from Gemini API');
  }
}