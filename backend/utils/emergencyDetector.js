const emergencyKeywords = [
  "chest pain",
  "heart attack",
  "breathing difficulty",
  "difficulty breathing",
  "shortness of breath",
  "can't breathe",
  "cannot breathe",
  "fainting",
  "unconscious",
  "passed out",
  "severe bleeding",
  "heavy bleeding",
  "stroke",
  "face drooping",
  "slurred speech",
  "weakness one side",
  "one side weakness",
  "very high fever",
  "fever 104",
  "fever 105",
  "dehydration",
  "not urinating",
  "pregnancy bleeding",
  "pregnancy severe pain",
  "baby not moving",
  "child not responding",
  "infant fever",
  "suicidal",
  "suicide",
  "self harm",
  "overdose",
  "poison",
  "poisoning",
  "seizure",
  "convulsion",
  "severe allergic reaction",
  "swollen face",
  "swollen tongue",
  "blue lips",
];

function detectEmergency(text = "") {
  const lowerText = text.toLowerCase();

  const matchedKeywords = emergencyKeywords.filter((keyword) =>
    lowerText.includes(keyword)
  );

  return {
    isEmergency: matchedKeywords.length > 0,
    matchedKeywords,
    emergencyMessage:
      matchedKeywords.length > 0
        ? "Emergency red flag detected. Please seek immediate medical help or contact local emergency services."
        : "",
  };
}

module.exports = {
  detectEmergency,
};