import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const initializeAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
};

export const generateChatResponse = async (userMessage: string, context: string): Promise<string> => {
  try {
    initializeAI();
    
    if (!ai) {
      console.warn("API Key not found, returning mock response.");
      return "Lo siento, no puedo conectar con el servidor de IA en este momento (Falta API Key).";
    }

    const model = 'gemini-3-flash-preview';
    
    const response = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: `Eres un asistente médico virtual útil y empático para el laboratorio clínico del Dr. Rabassa.
        Tu objetivo es ayudar a los pacientes a entender sus resultados de análisis y guiarlos sobre los servicios.
        
        Contexto actual:
        ${context}
        
        Reglas:
        1. Sé conciso, amable y profesional.
        2. No des diagnósticos médicos definitivos, siempre sugiere consultar al médico para interpretaciones clínicas profundas.
        3. Si te preguntan por glucosa 98 mg/dL, explica que es un nivel normal (70-100 en ayunas).
        4. Usa formato markdown simple si es necesario.`,
        temperature: 0.7,
      }
    });

    return response.text || "Lo siento, no pude generar una respuesta.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Hubo un error al procesar tu consulta. Por favor inténtalo más tarde.";
  }
};