import { GoogleGenAI, Type } from "@google/genai";
import { SeoResult } from "../types";

// Helper to validate environment variable
const getApiKey = (): string => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is missing in process.env");
    throw new Error("API Key is missing. Please check your configuration.");
  }
  return apiKey;
};

export const generateSeoData = async (articleText: string): Promise<SeoResult> => {
  const apiKey = getApiKey();
  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    Tu es un expert SEO (Search Engine Optimization) avec 10 ans d'expérience. 
    Ta mission est d'analyser le texte d'un article fourni et de générer les métadonnées optimales pour le référencement naturel.
    Le résultat doit être en français.
    
    Règles spécifiques :
    - Expression clé principale : Le mot-clé le plus pertinent et à fort potentiel.
    - Slug : URL friendly, court, contenant le mot-clé principal.
    - Meta description : Accrocheuse, incitant au clic, moins de 160 caractères.
    - Sous-titres : Une liste de H2/H3 optimisés sémantiquement basés sur le contenu.
    - Étiquettes (Tags) : 5 à 8 tags pertinents.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyse l'article suivant et fournis les éléments SEO demandés :\n\n${articleText}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainKeyword: { 
              type: Type.STRING,
              description: "L'expression clé principale de l'article."
            },
            slug: { 
              type: Type.STRING,
              description: "L'URL slug optimisée pour le SEO."
            },
            metaDescription: { 
              type: Type.STRING,
              description: "La méta description optimisée (max 160 caractères)."
            },
            subtitles: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Liste de sous-titres (H2) optimisés."
            },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Liste des étiquettes (tags) pertinentes."
            }
          },
          required: ["mainKeyword", "slug", "metaDescription", "subtitles", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    // Since we used responseMimeType: application/json, the text should be valid JSON.
    const data = JSON.parse(text) as SeoResult;
    return data;

  } catch (error) {
    console.error("Error generating SEO data:", error);
    throw error;
  }
};