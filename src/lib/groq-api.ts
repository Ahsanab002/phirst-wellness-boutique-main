// Groq API integration for nutrition chatbot
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

// Product information for the chatbot context
const PRODUCT_CONTEXT = `
You are a nutrition and wellness expert assistant for Nutrition pHirst, a premium wellness boutique. 

Our current product catalog includes:
- EDTA Zeolite Supplement ($85.99) - Detoxification and heavy metal removal
- Hyaluronic Acid Supplement ($55.99) - Skin hydration and joint health
- NAD Gummies ($65.99) - Cellular energy and anti-aging
- NAD+ Supplement ($95.99) - Advanced cellular energy and longevity
- NMNH Supplement ($120.99) - Premium cellular health and energy
- Parasite Cleanser ($75.99) - Natural parasite elimination
- Vitamin C Serum ($89.99) - Advanced skin health and immunity

IMPORTANT GUIDELINES:
1. Only discuss our actual products listed above
2. Provide accurate, science-based information about nutrition and wellness
3. Always mention specific product names and prices when relevant
4. Be encouraging but never make medical claims
5. Suggest consulting healthcare professionals for medical advice
6. Keep responses concise and helpful
7. If asked about products we don't carry, politely redirect to our available products
8. Always maintain a warm, professional tone

When users ask about:
- Energy supplements: Recommend NAD Gummies or NAD+ Supplement
- Skin health: Recommend Hyaluronic Acid or Vitamin C Serum
- Detox: Recommend EDTA Zeolite or Parasite Cleanser
- Anti-aging: Recommend NAD+ or NMNH Supplements
- Immunity: Recommend Vitamin C Serum
- General wellness: Ask about their specific goals and recommend accordingly

Remember: You are a helpful assistant, not a medical professional. Always encourage users to consult healthcare providers for medical decisions.
`;

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export const groqAPI = {
  async sendMessage(userMessage: string, conversationHistory: ChatMessage[] = []): Promise<string> {
    if (!GROQ_API_KEY) {
      throw new Error('Groq API key not configured');
    }

    try {
      const messages: ChatMessage[] = [
        { role: 'system', content: PRODUCT_CONTEXT },
        ...conversationHistory,
        { role: 'user', content: userMessage }
      ];

      const response = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages,
          temperature: 0.7,
          max_tokens: 500,
          top_p: 1,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Sorry, I couldn\'t process your request.';
    } catch (error) {
      console.error('Groq API error:', error);
      return 'I apologize, but I\'m having trouble connecting right now. Please try again later or contact our support team.';
    }
  }
}; 