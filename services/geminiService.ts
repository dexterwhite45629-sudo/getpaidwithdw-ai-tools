import { GoogleGenAI } from "@google/genai";

// Initialize the Google GenAI client
// The API key is assumed to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates an image using "Nano Banana" (gemini-2.5-flash-image).
 * Returns a base64 string of the image.
 */
export const generateImage = async (prompt: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { text: prompt },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Failed to generate image:", error);
    return null;
  }
};

/**
 * Helper specifically for the hero image to maintain consistency
 */
export const generateHeroImage = async (): Promise<string | null> => {
  return generateImage('Abstract 3D render of digital gold coins and black futuristic server nodes connecting, hyper-realistic, luxurious gold and matte black theme, cinematic lighting, 4k resolution, minimalism, wealth and technology fusion.');
};