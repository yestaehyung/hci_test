import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

function dataUrlToBlob(dataUrl: string): {mimeType: string, data: string} {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/png';
    const data = parts[1];
    return { mimeType, data };
}

export const transformToGhibliStyle = async (
    sketchDataUrl: string | null,
    userPrompt: string
): Promise<string> => {
    try {
        const parts: ({ text: string } | { inlineData: { mimeType: string, data: string } })[] = [];
        
        if (sketchDataUrl) {
            const { mimeType, data } = dataUrlToBlob(sketchDataUrl);

            parts.push({
                inlineData: { mimeType, data },
            });
            
            let instructionText = `You are a master artist AI specializing in creating new artwork in the iconic Studio Ghibli style. Your task is to use the provided user sketch as a blueprint to create a brand new, fully rendered Ghibli masterpiece.

**Core Directive: Recreate, Do Not Alter Content**
- Your primary goal is to **recreate** the scene from the user's sketch in the Studio Ghibli style.
- The composition, shapes, and core elements from the sketch are your strict guide. **Do not add, remove, or reinterpret the content of the drawing.**
- The final result must be a **completely new image**. It should **not** look like the original sketch was simply colored in. The original sketch lines must not be visible in the final artwork.

**Ghibli Style Application Rules:**
Apply the Ghibli aesthetic with the following characteristics:
1.  **Color Palette:** Use a rich, vibrant, yet natural color palette. Think lush greens, deep sky blues, warm earth tones, and soft pastels. Avoid overly saturated or artificial colors.
2.  **Backgrounds:** Render backgrounds as if they are detailed, hand-painted watercolor paintings. Pay close attention to clouds (make them fluffy and voluminous), foliage (make it detailed and alive), and water (give it a clear, sparkling quality).
3.  **Lighting:** Create a soft, warm, and often nostalgic lighting effect. Use gentle sunbeams, dappled light through trees, or a gentle glow. The lighting should evoke a sense of peace and wonder.
4.  **Textures:** Apply subtle, hand-drawn textures to surfaces. Avoid clean, vector-like finishes. The final image should feel organic and painterly.`

            if (userPrompt.trim()) {
                instructionText += `\n\n**User's Note (for Mood Only):** The user has provided a hint for the mood: "${userPrompt}". Use this ONLY for inspiration on color and light. It must not influence the content of the sketch.`;
            }
            
            parts.push({ text: instructionText });

        } else {
            // Fallback for text-only prompts.
            const promptText = `Create a beautiful, scenic, and peaceful illustration in the iconic, hand-drawn animation style of Studio Ghibli, based on this description: "${userPrompt}". Emphasize vibrant colors, soft lighting, and detailed natural backgrounds. High quality, masterpiece.`;
            parts.push({ text: promptText });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: parts,
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const firstPart = response.candidates?.[0]?.content?.parts?.[0];

        if (firstPart && 'inlineData' in firstPart && firstPart.inlineData) {
            const base64ImageBytes = firstPart.inlineData.data;
            const imageMimeType = firstPart.inlineData.mimeType;
            return `data:${imageMimeType};base64,${base64ImageBytes}`;
        }
        
        // Handle cases where the first part is text (e.g., safety rejection)
        if (firstPart && 'text' in firstPart) {
             throw new Error(`Image generation failed. The model responded with: ${firstPart.text}`);
        }
        
        throw new Error("No image was generated. The model might have refused the prompt.");

    } catch (error) {
        console.error("Error transforming image with Gemini:", error);
        if (error instanceof Error && error.message.includes('SAFETY')) {
             throw new Error("The request was blocked due to safety settings. Please adjust your sketch or prompt.");
        }
        throw new Error("Failed to communicate with the AI model. Please check your prompt and try again.");
    }
};
