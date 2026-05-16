function extractJson(text) {
  try {
    return JSON.parse(text);
  } catch (error) {
    const firstBrace = text.indexOf("{");
    const lastBrace = text.lastIndexOf("}");

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      const jsonText = text.slice(firstBrace, lastBrace + 1);

      try {
        return JSON.parse(jsonText);
      } catch (innerError) {
        return null;
      }
    }

    return null;
  }
}

function fallbackResponse(rawText, mode = "general") {
  return {
    success: true,
    mode,
    riskLevel: "Medium",
    shortSummary:
      "The AI response could not be fully structured, but safe guidance is provided.",
    possibleCauses: [
      "Multiple causes are possible.",
      "A qualified medical professional should evaluate the symptoms.",
    ],
    safeNextSteps: [
      "Monitor symptoms carefully.",
      "Avoid self-medication.",
      "Consult a qualified doctor or pharmacist.",
    ],
    whatToAvoid: [
      "Do not take random medicines.",
      "Do not ignore worsening symptoms.",
      "Do not delay care if red flags appear.",
    ],
    redFlags: [
      "Chest pain",
      "Breathing difficulty",
      "Fainting",
      "Severe bleeding",
      "Severe weakness",
      "Confusion",
      "High fever",
      "Suicidal thoughts",
      "Overdose risk",
    ],
    doctorWarning:
      "This is not a final diagnosis. Please consult a qualified doctor for proper medical advice.",
    hinglishAnswer:
      "Yeh final diagnosis nahi hai. Symptoms agar zyada hain ya badh rahe hain to doctor se consult karein. Emergency signs ho to turant medical help lein.",
    rawAiText: rawText,
  };
}

module.exports = {
  extractJson,
  fallbackResponse,
};