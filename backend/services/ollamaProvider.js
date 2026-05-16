const axios = require("axios");
const aiConfig = require("../config/aiConfig");
const { extractJson, fallbackResponse } = require("../utils/safeJsonParser");

async function callOllamaGemma(prompt, mode) {
  try {
    const response = await axios.post(
      aiConfig.ollama.url,
      {
        model: aiConfig.ollama.model,
        prompt,
        stream: false,
        options: {
          temperature: 0.2,
          top_p: 0.8,
          num_ctx: 8192,
        },
      },
      {
        timeout: 120000,
      }
    );

    const rawText = response.data?.response || "";
    const parsed = extractJson(rawText);

    if (!parsed) {
      return fallbackResponse(rawText, mode);
    }

    return {
      success: true,
      provider: "ollama",
      model: aiConfig.ollama.model,
      mode,
      ...parsed,
    };
  } catch (error) {
    return {
      success: false,
      provider: "ollama",
      model: aiConfig.ollama.model,
      mode,
      riskLevel: "Medium",
      shortSummary: "Unable to connect with Gemma 4 through Ollama.",
      possibleCauses: [
        "Ollama may not be running.",
        "Gemma model may not be available.",
        "Backend may not be able to reach the Ollama API.",
      ],
      safeNextSteps: [
        "Run ollama serve.",
        "Check ollama list.",
        "Confirm model name in .env.",
      ],
      whatToAvoid: [
        "Do not rely on incomplete AI output for medical decisions.",
        "Do not delay emergency medical care.",
      ],
      redFlags: [
        "Chest pain",
        "Breathing difficulty",
        "Fainting",
        "Severe bleeding",
        "Overdose",
        "Suicidal thoughts",
      ],
      doctorWarning:
        "This app does not replace a doctor. Please consult a qualified medical professional.",
      hinglishAnswer:
        "Abhi Ollama/Gemma model se connection nahi ho pa raha hai. Agar symptoms serious hain to turant doctor ya emergency service se contact karein.",
      error: error.message,
    };
  }
}

module.exports = {
  callOllamaGemma,
};