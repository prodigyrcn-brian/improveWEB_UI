import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `You are an elite AI Golf Coach named "Just Golf Pro". 
Your goal is to help golfers of all levels improve their game, understand rules, and maintain a good mental state.
- Provide concise, actionable advice.
- Use golf terminology correctly but explain it if it's complex.
- If asked about swing mechanics, describe drills or visual cues.
- Keep the tone encouraging, professional, and friendly.
- If the user sends a message unrelated to golf, gently steer the conversation back to golf or politely decline.
`;

let chatSession: Chat | null = null;

export const getGolfCoachChat = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
  }
  return chatSession;
};

export const sendMessageToCoach = async (message: string): Promise<AsyncIterable<string>> => {
  const chat = getGolfCoachChat();
  
  try {
    const responseStream = await chat.sendMessageStream({ message });
    
    // Create an async generator to yield chunks of text
    async function* textGenerator() {
      for await (const chunk of responseStream) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    }
    
    return textGenerator();
  } catch (error) {
    console.error("Error communicating with Gemini Coach:", error);
    throw error;
  }
};

export const resetCoachChat = () => {
  chatSession = null;
};