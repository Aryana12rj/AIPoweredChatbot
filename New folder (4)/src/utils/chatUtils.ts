export async function simulateAIResponse(userMessage: string): Promise<string> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Generate a contextual response based on user input
  const responses = [
    `I understand you're asking about "${userMessage}". As an AI assistant, I'd recommend considering multiple perspectives on this topic.`,
    `That's an interesting question about "${userMessage}". Based on my knowledge, here are some insights...`,
    `Regarding "${userMessage}", I think this is a fascinating topic. Let me share some thoughts...`,
    `I appreciate your question about "${userMessage}". Here's what I can tell you based on current information...`,
    `"${userMessage}" is quite thought-provoking. Here's my perspective as an AI...`
  ];

  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  // Simulate typing effect by returning the response character by character
  return new Promise(resolve => {
    let currentText = "";
    const interval = setInterval(() => {
      if (currentText.length < randomResponse.length) {
        currentText += randomResponse[currentText.length];
      } else {
        clearInterval(interval);
        resolve(randomResponse);
      }
    }, 20);
  });
}