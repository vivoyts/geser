
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSEOContent(niche: string, keywords: string[]) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a short SEO-friendly backlink profile bio and 3 unique niche-relevant comments for backlink submission. 
    Niche: ${niche}
    Keywords: ${keywords.join(', ')}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          bio: { type: Type.STRING },
          comments: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["bio", "comments"]
      }
    }
  });
  
  return JSON.parse(response.text);
}

export async function optimizeUrlList(urls: string[]) {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these URLs and categorize them for SEO backlink relevance (High Quality, Forum, Blog, Web2.0).
    URLs: ${urls.slice(0, 50).join('\n')}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            url: { type: Type.STRING },
            category: { type: Type.STRING },
            strength: { type: Type.NUMBER }
          },
          required: ["url", "category", "strength"]
        }
      }
    }
  });

  return JSON.parse(response.text);
}
