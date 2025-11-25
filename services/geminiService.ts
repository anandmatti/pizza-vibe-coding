import { GoogleGenAI, Type } from "@google/genai";
import { PizzaSpecial, StyleSettings, CaptionResult } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCaptions = async (
  pizza: PizzaSpecial,
  style: StyleSettings
): Promise<CaptionResult[]> => {
  if (!apiKey) {
    console.error("API Key is missing");
    throw new Error("API Key is missing. Please configure process.env.API_KEY");
  }

  const humorDesc = style.humorLevel < 4 ? "Subtle" : style.humorLevel > 7 ? "Over-the-top/Hilarious" : "Balanced";
  const trendsDesc = style.useTrends ? "Incorporate current internet slang or memes where appropriate." : "Keep it classic, no internet slang.";

  const prompt = `
    Create 5 distinct social media captions for a pizzeria's daily special.
    
    Product Details:
    - Name: ${pizza.name}
    - Ingredients: ${pizza.ingredients}
    - Price/Offer: ${pizza.price}
    - Theme/Occasion: ${pizza.theme || "General Daily Special"}

    Style Configuration:
    - Brand Voice: ${style.voice}
    - Humor Level: ${humorDesc} (Scale: ${style.humorLevel}/10)
    - Trend Usage: ${trendsDesc}

    Requirements:
    1. Generate exactly 5 options.
    2. Vary the lengths (Short punchy, Medium descriptive, Long with CTA).
    3. Include relevant emojis automatically.
    4. Generate 3-5 relevant hashtags for each.
    5. Output valid JSON only.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              content: { 
                type: Type.STRING, 
                description: "The main caption text including emojis." 
              },
              tone: { 
                type: Type.STRING, 
                description: "A one or two word description of the specific tone of this caption (e.g., 'Witty', 'Urgent')." 
              },
              hashtags: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of hashtags."
              }
            },
            required: ["content", "tone", "hashtags"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("Empty response from Gemini");
    }

    const results = JSON.parse(jsonText) as CaptionResult[];
    return results;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};