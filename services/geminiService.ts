import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelName = 'gemini-3-flash-preview';

export const generatePlanFromScenario = async (scenarioText: string): Promise<string> => {
  const systemInstruction = `You are an expert AI assistant. Your task is to convert an industry-specific scenario into a structured, actionable plan.
The plan should break down the scenario into key objectives, detailed steps for each objective, and potential considerations or challenges.
Format the plan clearly using Markdown with headings and bullet points for readability.`;

  const prompt = `Scenario:
---
${scenarioText}
---

Generate a structured plan based on the above scenario.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text || "No plan generated.";
  } catch (error) {
    console.error("Error generating plan from Gemini:", error);
    if (error instanceof Error) {
      throw new Error(`Gemini API request failed: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};

export const generateAgentConceptFromPlan = async (planText: string): Promise<string> => {
  const systemInstruction = `You are an expert AI system architect. Based on the provided strategic plan, generate a conceptual description for an AI agent or application.
Your description should be well-structured and detailed, covering the following aspects:

1. **Overview:**
    *   Purpose and core functionality of the AI agent/app.
    *   Key benefits it would provide.

2. **Protocol Relevance (Conceptual):**
    *   **Google's Agent to Agent (A2A) Protocol:** How might this protocol be conceptually relevant for inter-agent communication or task delegation?
    *   **Model Context Protocol:** How could this protocol be conceptually useful for managing and sharing context?

3. **High-Level Tech Stack Suggestion:**
    *   **Data Indexing & Embeddings:** Lightweight VectorDB (e.g., FAISS, Chroma, LanceDB) and embedding models.
    *   **Frontend UI:** JavaScript/TypeScript with React.
    *   **Backend & Persistence:** Node.js/Python backend and suitable database.

4. **End-to-End Workflows & Automation:**
    *   Potential trigger/event-based mechanisms.
    *   Notification possibilities.

5. **Initial Documentation Note:**
    *   Brief statement on how this serves as foundational documentation.

Format the output using Markdown.`;

  const prompt = `Plan:
---
${planText}
---

Generate the conceptual AI agent/application description based on the above plan.`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });
    return response.text || "No concept generated.";
  } catch (error) {
    console.error("Error generating agent concept from Gemini:", error);
    if (error instanceof Error) {
      throw new Error(`Gemini API request failed: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};
