
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { ZodiacSign, TarotCardData, ApiKeyError } from '../types';

let ai: GoogleGenAI | null = null;

const initializeAi = (): { error?: boolean, message?: string } => {
  if (ai) return {};
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY environment variable not set.");
    return { error: true, message: "API Key not configured. Please contact support or ensure the API_KEY environment variable is set." };
  }
  try {
    ai = new GoogleGenAI({ apiKey });
    return {};
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
    return { error: true, message: "Failed to initialize AI service. Please check your API key or network connection." };
  }
};

export const checkApiKey = (): { error: boolean, message?: string } => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    return { error: true, message: "Cosmic Connection Error: API Key is missing. Please ensure it's configured to unlock your daily insights." };
  }
  const initResult = initializeAi();
  if(initResult.error) return { error: true, message: initResult.message };
  return { error: false };
};


export const getDailyHoroscope = async (sign: ZodiacSign): Promise<string> => {
  const initResult = initializeAi();
  if (initResult.error || !ai) throw new Error(initResult.message || "AI service not initialized.");

  try {
    const prompt = `Provide a concise and uplifting daily horoscope for ${sign} for today. Focus on positive insights, potential opportunities, and a touch of mystical advice. Limit to 2-3 impactful sentences.`;
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text.trim();
  } catch (error: any) {
    console.error("Error fetching horoscope:", error);
    throw new Error(`Failed to divine your horoscope: ${error.message || 'Unknown error'}`);
  }
};

export const getTarotReading = async (sign: ZodiacSign): Promise<TarotCardData[]> => {
  const initResult = initializeAi();
  if (initResult.error || !ai) throw new Error(initResult.message || "AI service not initialized.");
  
  try {
    const prompt = `Generate a 9-card tarot reading for a ${sign} for today, covering the 9 positions of a standard spread (Current Situation, Challenge, Past, Future, etc.). For each card, provide its name and a brief, insightful 1-sentence interpretation.`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
        responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                cardName: {
                  type: Type.STRING,
                  description: 'The name of the tarot card.',
                },
                interpretation: {
                  type: Type.STRING,
                  description: 'A brief interpretation of the card in its position.',
                },
              },
              required: ['cardName', 'interpretation'],
            },
        },
      }
    });

    let jsonStr = response.text.trim();
    
    // The response with responseSchema should be valid JSON, but a markdown fence check is a safe fallback.
    if (jsonStr.startsWith('```json')) {
      jsonStr = jsonStr.slice(7, -3).trim();
    } else if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.slice(3, -3).trim();
    }
    
    try {
      const parsedData = JSON.parse(jsonStr);
      if (Array.isArray(parsedData) && parsedData.every(item => typeof item.cardName === 'string' && typeof item.interpretation === 'string')) {
        if (parsedData.length !== 9) {
          console.warn(`Tarot reading returned ${parsedData.length} cards, expected 9.`, parsedData);
        }
        return parsedData as TarotCardData[];
      } else {
        console.error("Parsed tarot data is not in the expected array format:", parsedData);
        throw new Error("Tarot reading response was not in the expected format.");
      }
    } catch (e: any) {
      console.error("Failed to parse tarot JSON response:", e, {jsonStr});
      throw new Error("The tarot cards are shrouded in mystery (failed to parse response).");
    }

  } catch (error: any) {
    console.error("Error fetching tarot reading:", error);
    if (error.message.includes("shrouded in mystery") || error.message.includes("not in the expected format")) {
        throw error;
    }
    throw new Error(`The tarot spirits are elusive today. Please try again later.`);
  }
};

export const generateZodiacFlower = async (sign: ZodiacSign): Promise<string> => {
  const initResult = initializeAi();
  if (initResult.error || !ai) throw new Error(initResult.message || "AI service not initialized.");

  try {
    const prompt = `Generate an image of a highly detailed, fantastical, and magical universe flower inspired by the zodiac sign ${sign}. The flower should be otherworldly, unique, and embody the core spiritual essence of ${sign}. Make it vibrant, ethereal, and set against a subtle cosmic background. Style: digital art, fantasy, bioluminescent accents.`;
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: { 
          numberOfImages: 1, 
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1' 
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0 && response.generatedImages[0].image?.imageBytes) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image data received for the cosmic flower.");
    }
  } catch (error: any) {
    console.error("Error generating zodiac flower:", error);
    throw new Error(`The cosmic garden is closed today: ${error.message || 'Unknown error'}`);
  }
};
