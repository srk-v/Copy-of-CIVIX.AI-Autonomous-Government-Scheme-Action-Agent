
import { GoogleGenAI, Type } from "@google/genai";
import { CitizenProfile, Scheme, DocumentScanResult, PolicyAnalysis } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getAIInstance = () => new GoogleGenAI({ apiKey: API_KEY });

/**
 * Robustly extracts the JSON string from a potentially noisy AI response.
 * Handles markdown wrapping (```json ... ```) and trailing conversational text.
 */
function extractJson(text: string): string {
  const firstBrace = text.indexOf('{');
  const firstBracket = text.indexOf('[');
  
  // Find where the JSON actually starts
  let start = -1;
  if (firstBrace !== -1 && firstBracket !== -1) {
    start = Math.min(firstBrace, firstBracket);
  } else {
    start = firstBrace !== -1 ? firstBrace : firstBracket;
  }

  if (start === -1) return text;

  const lastBrace = text.lastIndexOf('}');
  const lastBracket = text.lastIndexOf(']');
  const end = Math.max(lastBrace, lastBracket);

  if (end === -1 || end < start) return text;

  return text.substring(start, end + 1);
}

export async function discoverSchemes(profile: CitizenProfile): Promise<string> {
  const ai = getAIInstance();
  const prompt = `Find current Indian government schemes for a citizen with the following profile:
    Age: ${profile.age}, Gender: ${profile.gender}, State: ${profile.state}, Income: ${profile.incomeRange}, Occupation: ${profile.occupation}, Category: ${profile.category || 'General'}.
    Include both Central and ${profile.state} State specific schemes.
    Focus on high-impact schemes with tangible benefits.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return response.text || "";
}

export async function analyzeSchemesDeeply(schemesRaw: string, profile: CitizenProfile): Promise<Scheme[]> {
  const ai = getAIInstance();
  const prompt = `
    ACT AS CIVIX.AI - AUTONOMOUS ACTION AGENT.
    Analyze the following schemes for this citizen: ${JSON.stringify(profile)}.
    Schemes Context: ${schemesRaw}
    
    CRITICAL INSTRUCTIONS:
    1. Verify eligibility using deep reasoning. Self-correct for income limits vs household size.
    2. Create a concrete 7-day action plan (Day 1, 3, 7).
    3. Identify specific document risks and rule ambiguities.
    4. Set a next autonomous check trigger.

    Output ONLY a valid JSON array of objects matching this schema:
    [{
      "id": string,
      "name": string,
      "provider": string,
      "eligibility": "YES" | "NO" | "PROBABLE",
      "benefit": string,
      "deadline": string,
      "urgency": "HIGH" | "MEDIUM" | "LOW",
      "confidence": number,
      "description": string,
      "requiredDocuments": [{"name": string, "status": "MISSING"}],
      "actionPlan": [{"day": number, "task": string, "status": "PENDING", "details": string}],
      "risks": {"ambiguity": string, "documentRisk": string},
      "nextCheck": {"trigger": string, "date": string}
    }]
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 8000 },
      responseMimeType: "application/json"
    }
  });

  try {
    const rawText = response.text || "[]";
    const cleanedJson = extractJson(rawText);
    return JSON.parse(cleanedJson);
  } catch (e) {
    console.error("JSON Parse Error in analyzeSchemesDeeply", e);
    // Attempt fallback to empty array to avoid crashing the UI
    return [];
  }
}

export async function analyzeFullPolicy(schemeName: string, profile: CitizenProfile): Promise<PolicyAnalysis> {
  const ai = getAIInstance();
  const prompt = `
    ACT AS CIVIX.AI - POLICY-TO-ACTION INTELLIGENCE SYSTEM.
    Analyze the FULL POLICY for the scheme: "${schemeName}" for a citizen profile: ${JSON.stringify(profile)}.
    
    INSTRUCTIONS:
    1. Reason over definitions, clauses, exceptions, and conditional logic.
    2. Translate policy into executable steps.
    3. Identify interpretation risks and ambiguities.

    Output ONLY a valid JSON object matching this schema:
    {
      "summary": [{"section": string, "rule": string, "impact": string}],
      "eligibility": [{"condition": string, "logic": string, "status": string}],
      "actions": [string],
      "documents": {"mandatory": [string], "conditional": [string], "optional": [string]},
      "risks": {"ambiguity": string, "interpretation": string, "implementation": string},
      "reevaluation": {"trigger": string, "date": string}
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      thinkingConfig: { thinkingBudget: 15000 },
      responseMimeType: "application/json"
    }
  });

  try {
    const rawText = response.text || "{}";
    const cleanedJson = extractJson(rawText);
    return JSON.parse(cleanedJson);
  } catch (e) {
    console.error("JSON Parse Error in analyzeFullPolicy", e);
    throw new Error("Failed to parse policy analysis response from AI.");
  }
}

export async function extractDocumentInfo(base64Image: string): Promise<DocumentScanResult> {
  const ai = getAIInstance();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: "image/jpeg" } },
        { text: "Extract Name, Date of Birth, and ID number from this document. Identify the document type (Aadhaar, PAN, Voter ID, etc.). Return as JSON." }
      ]
    },
    config: {
      responseMimeType: "application/json"
    }
  });
  
  try {
    const rawText = response.text || "{}";
    const cleanedJson = extractJson(rawText);
    return JSON.parse(cleanedJson);
  } catch (e) {
    console.error("JSON Parse Error in extractDocumentInfo", e);
    return {};
  }
}
