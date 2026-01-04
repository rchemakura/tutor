
import { GoogleGenAI, Type } from "@google/genai";
import { FeedbackResult, QuoteResult } from "../types";

const API_KEY = process.env.API_KEY || '';

export const getGeminiClient = () => {
  if (!API_KEY) {
    console.warn("API_KEY is not defined in the environment.");
  }
  return new GoogleGenAI({ apiKey: API_KEY });
};

export const analyzeEssay = async (essay: string, prompt: string): Promise<FeedbackResult> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze this college application essay for the following prompt: "${prompt}". 
    Essay: ${essay}`,
    config: {
      systemInstruction: `You are a world-class college admissions counselor from an Ivy League institution. 
      Evaluate the essay based on: Narrative voice, authenticity, structural clarity, and how well it answers the prompt.
      Provide a constructive, high-quality critique.`,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER, description: "A score from 1-10" },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
          detailedAnalysis: { type: Type.STRING }
        },
        required: ["score", "strengths", "improvements", "detailedAnalysis"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as FeedbackResult;
};

export const chatWithTutor = async (history: {role: 'user' | 'model', text: string}[], message: string, subject: string) => {
  const ai = getGeminiClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are an expert high school tutor specializing in ${subject}. 
      Your goal is to explain complex concepts clearly, use analogies, and encourage the student. 
      Keep explanations concise but deep. Do not just give answers; guide the student to the solution.`,
    },
  });

  const response = await chat.sendMessage({ message });
  return response.text;
};

/**
 * Agentic Research Function
 * Uses Google Search Grounding to find real-time university data.
 */
export const researchUniversity = async (query: string) => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
      systemInstruction: "You are a specialized University Admissions Research Agent. Provide precise, up-to-date information regarding college requirements, deadlines, and campus life using Google Search."
    },
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

/**
 * Generates a tailored counseling quote based on user requirements.
 */
export const generateQuote = async (requirements: { grade: string, targetSchools: string, needs: string }): Promise<QuoteResult> => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a personalized college counseling package for a student with these details:
    Grade: ${requirements.grade}
    Target Schools: ${requirements.targetSchools}
    Specific Needs: ${requirements.needs}`,
    config: {
      systemInstruction: "You are a senior admissions strategy consultant at VReal Services. Create a compelling, professional service package. Pricing should be realistic for premium US counseling (e.g., $1500 - $8000 depending on complexity). Respond in JSON.",
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          packageName: { type: Type.STRING },
          estimatedPrice: { type: Type.STRING },
          includedServices: { type: Type.ARRAY, items: { type: Type.STRING } },
          strategicRationale: { type: Type.STRING }
        },
        required: ["packageName", "estimatedPrice", "includedServices", "strategicRationale"]
      }
    }
  });

  return JSON.parse(response.text || '{}') as QuoteResult;
};
