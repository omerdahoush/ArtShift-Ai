import { GoogleGenAI } from "@google/genai";
import { ArtStyle } from "../types";

const API_KEY = process.env.API_KEY || '';

// Helper to convert File to Base64
export const fileToGenerativePart = async (file: File): Promise<{ data: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
      const base64Data = base64String.split(',')[1];
      resolve({
        data: base64Data,
        mimeType: file.type,
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export const generateStylizedImage = async (
  imageFile: File, 
  style: ArtStyle,
  customPrompt?: string
): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // Prepare image part
  const imagePart = await fileToGenerativePart(imageFile);

  // Construct the prompt
  // We want the model to output an image, so we describe the desired transformation.
  const basePrompt = `Transform this image into a high-quality ${style.name} art style.`;
  const styleDetails = style.promptModifier;
  const userDetails = customPrompt ? `Additional requirements: ${customPrompt}` : '';
  const finalPrompt = `${basePrompt} ${styleDetails} ${userDetails}. Maintain the original subject composition but strictly apply the artistic style. Return ONLY the image.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', // Good balance of speed and image capability
      contents: {
        parts: [
          { inlineData: imagePart },
          { text: finalPrompt }
        ]
      },
      // Note: gemini-2.5-flash-image does not support responseMimeType or tools for this specific mode usually,
      // but we need to ensure it generates an image.
    });

    // Extract image from response
    // The model typically returns the image as the first part if successful in image generation mode.
    // However, we should iterate to be safe.
    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response candidates returned from Gemini.");
    }

    const parts = candidates[0].content.parts;
    let generatedImageBase64 = null;

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        generatedImageBase64 = part.inlineData.data;
        break;
      }
    }

    if (!generatedImageBase64) {
      // Sometimes it might return text refusing the request or describing it if it failed to generate.
      const textPart = parts.find(p => p.text)?.text;
      if (textPart) {
        throw new Error(`Model returned text instead of image: ${textPart.slice(0, 100)}...`);
      }
      throw new Error("No image data found in the response.");
    }

    return `data:image/png;base64,${generatedImageBase64}`;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
