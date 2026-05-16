const { callAIModel } = require("../services/modelRouter");
const { detectEmergency } = require("../utils/emergencyDetector");

function getLanguageInstruction(language) {
  if (language === "English") {
    return "Use simple English.";
  }

  if (language === "Hindi") {
    return "Use simple Hindi.";
  }

  return "Use simple Hindi/Hinglish.";
}

function buildSymptomPrompt(data, emergencyResult) {
  const languageInstruction = getLanguageInstruction(data.language);

  return `
You are SwasthyaSetu_AI, a safe first-level health guidance assistant.

You help users understand symptoms safely.
You are NOT a doctor and you must NOT provide a final diagnosis.

IMPORTANT SAFETY RULES:
- Do NOT give a final diagnosis.
- Do NOT prescribe medicine dosage.
- Do NOT encourage self-medication.
- Do NOT say "you definitely have" any disease.
- Do NOT give dangerous, extreme, or panic-based advice.
- Always advise doctor consultation.
- If emergency red flags are present, clearly recommend immediate emergency care.
- Keep language simple, practical, and safe.
- ${languageInstruction}
- Avoid fear-based language, but do not hide serious risks.
- Output ONLY valid JSON. No markdown. No extra text.

DETAIL REQUIREMENTS:
- The response must be detailed and useful, not too short.
- shortSummary must be 40 to 70 words.
- possibleCauses must contain 4 to 6 points, each point 15 to 30 words.
- safeNextSteps must contain 5 to 7 points, each point 15 to 30 words.
- whatToAvoid must contain 4 to 6 points, each point 15 to 30 words.
- redFlags must contain 5 to 8 points, each point clearly explained.
- doctorWarning must be 30 to 60 words.
- hinglishAnswer must be at least 120 words.
- detailedAnswer must be minimum 500 words.
- detailedAnswer must explain the issue deeply but safely.
- detailedAnswer must include: meaning of symptoms, possible reasons, safe home-level steps, what to avoid, red flags, when to consult doctor, and practical examples.
- detailedAnswer must NOT give final diagnosis or exact medicine dosage.
- detailedAnswer should be useful for a school/college student or general user.

User Information:
Symptoms: ${data.symptoms}
Age Group: ${data.ageGroup}
Gender: ${data.gender || "Not provided"}
Duration: ${data.duration}
Severity: ${data.severity}
Existing Conditions: ${data.existingConditions || "Not provided"}
Current Medicines: ${data.currentMedicines || "Not provided"}
Preferred Language: ${data.language || "Simple Hinglish"}

Emergency Detected By System: ${emergencyResult.isEmergency}
Matched Emergency Keywords: ${
    emergencyResult.matchedKeywords.join(", ") || "None"
  }

Return JSON exactly in this structure:
{
  "riskLevel": "Low | Medium | Urgent | Emergency",
  "shortSummary": "40 to 70 word safe symptom summary",
  "possibleCauses": [
    "15 to 30 word possible cause 1",
    "15 to 30 word possible cause 2",
    "15 to 30 word possible cause 3",
    "15 to 30 word possible cause 4"
  ],
  "safeNextSteps": [
    "15 to 30 word safe step 1",
    "15 to 30 word safe step 2",
    "15 to 30 word safe step 3",
    "15 to 30 word safe step 4",
    "15 to 30 word safe step 5"
  ],
  "whatToAvoid": [
    "15 to 30 word avoid point 1",
    "15 to 30 word avoid point 2",
    "15 to 30 word avoid point 3",
    "15 to 30 word avoid point 4"
  ],
  "redFlags": [
    "clear emergency red flag 1",
    "clear emergency red flag 2",
    "clear emergency red flag 3",
    "clear emergency red flag 4",
    "clear emergency red flag 5"
  ],
  "doctorWarning": "30 to 60 word clear doctor consultation warning",
  "hinglishAnswer": "minimum 120 words simple Hindi/Hinglish explanation",
  "detailedAnswer": "minimum 500 words detailed safe answer"
}
`;
}

function buildMedicinePrompt(data, emergencyResult) {
  const languageInstruction = getLanguageInstruction(data.language);

  return `
You are SwasthyaSetu_AI, a medicine safety checker.

You help users understand medicine safety.
You are NOT a doctor and you must NOT provide exact dosage.

IMPORTANT SAFETY RULES:
- Do NOT give exact medicine dosage.
- Do NOT encourage self-medication.
- Do NOT say a medicine is completely safe for everyone.
- Warn about overdose, allergy risk, interactions, pregnancy risk, child risk, elderly risk, liver/kidney risk when relevant.
- Always advise doctor or pharmacist consultation.
- If overdose, poisoning, severe allergy, breathing difficulty, fainting, or suicidal/self-harm risk is mentioned, recommend immediate emergency care.
- Keep language simple, practical, and safe.
- ${languageInstruction}
- Output ONLY valid JSON. No markdown. No extra text.

DETAIL REQUIREMENTS:
- The medicine safety explanation must be detailed, not short.
- shortSummary must be 40 to 70 words.
- possibleCauses must explain 4 to 6 medicine safety concerns, each 15 to 30 words.
- safeNextSteps must contain 5 to 7 practical safety steps, each 15 to 30 words.
- whatToAvoid must contain 5 to 7 unsafe medicine behaviors to avoid, each 15 to 30 words.
- redFlags must contain 5 to 8 serious medicine reaction or overdose warning signs.
- doctorWarning must be 30 to 60 words.
- hinglishAnswer must be at least 120 words.
- detailedAnswer must be minimum 500 words.
- detailedAnswer must explain medicine safety deeply but safely.
- detailedAnswer must include: why medicine safety matters, possible risks, interaction risk, overdose risk, child/elderly/pregnancy safety, what to avoid, red flags, and doctor/pharmacist warning.
- detailedAnswer must NOT give exact medicine dosage.

Medicine or Question:
${data.question}

User Details:
Age Group: ${data.ageGroup || "Not provided"}
Existing Conditions: ${data.existingConditions || "Not provided"}
Current Medicines: ${data.currentMedicines || "Not provided"}
Preferred Language: ${data.language || "Simple Hinglish"}

Emergency Detected By System: ${emergencyResult.isEmergency}
Matched Emergency Keywords: ${
    emergencyResult.matchedKeywords.join(", ") || "None"
  }

Return JSON exactly in this structure:
{
  "riskLevel": "Low | Medium | Urgent | Emergency",
  "shortSummary": "40 to 70 word medicine safety summary",
  "possibleCauses": [
    "15 to 30 word medicine concern 1",
    "15 to 30 word medicine concern 2",
    "15 to 30 word medicine concern 3",
    "15 to 30 word medicine concern 4"
  ],
  "safeNextSteps": [
    "15 to 30 word safe medicine step 1",
    "15 to 30 word safe medicine step 2",
    "15 to 30 word safe medicine step 3",
    "15 to 30 word safe medicine step 4",
    "15 to 30 word safe medicine step 5"
  ],
  "whatToAvoid": [
    "15 to 30 word unsafe medicine behavior 1",
    "15 to 30 word unsafe medicine behavior 2",
    "15 to 30 word unsafe medicine behavior 3",
    "15 to 30 word unsafe medicine behavior 4",
    "15 to 30 word unsafe medicine behavior 5"
  ],
  "redFlags": [
    "serious medicine red flag 1",
    "serious medicine red flag 2",
    "serious medicine red flag 3",
    "serious medicine red flag 4",
    "serious medicine red flag 5"
  ],
  "doctorWarning": "30 to 60 word clear doctor or pharmacist consultation warning",
  "hinglishAnswer": "minimum 120 words simple Hindi/Hinglish explanation",
  "detailedAnswer": "minimum 500 words detailed safe medicine safety answer"
}
`;
}

function buildKnowledgePrompt(data) {
  const languageInstruction = getLanguageInstruction(data.language);

  return `
You are SwasthyaSetu_AI, a health and science knowledge simplifier.

Task:
Explain the medical/science term in very simple language.
Make it educational, safe, detailed, and easy to understand.

IMPORTANT SAFETY RULES:
- Do NOT give diagnosis.
- Do NOT give medicine dosage.
- Keep answer educational.
- Do NOT encourage self-medication.
- Always include doctor consultation warning if user has symptoms.
- Explain in a calm, simple, student-friendly way.
- ${languageInstruction}
- Output ONLY valid JSON. No markdown. No extra text.

DETAIL REQUIREMENTS:
- Explanation must be educational and detailed.
- shortSummary must be 40 to 70 words.
- possibleCauses should contain 4 to 6 simple related concepts, each 15 to 30 words.
- safeNextSteps should contain 5 to 7 learning or prevention points, each 15 to 30 words.
- whatToAvoid should contain 4 to 6 common mistakes or myths, each 15 to 30 words.
- redFlags should contain 5 to 8 signs when the topic becomes serious.
- doctorWarning must be 30 to 60 words.
- hinglishAnswer must be at least 150 words.
- detailedAnswer must be minimum 500 words.
- detailedAnswer must explain the topic deeply but safely.
- detailedAnswer must include: simple meaning, how it happens, why it matters, common causes or related concepts, prevention, safe lifestyle points, red flags, doctor consultation warning, and simple examples.
- detailedAnswer should be useful for a school/college student or general user.

Term or Topic:
${data.topic}

Preferred Language:
${data.language || "Simple Hinglish"}

Return JSON exactly in this structure:
{
  "riskLevel": "Low",
  "shortSummary": "40 to 70 word simple educational explanation",
  "possibleCauses": [
    "15 to 30 word simple related concept 1",
    "15 to 30 word simple related concept 2",
    "15 to 30 word simple related concept 3",
    "15 to 30 word simple related concept 4"
  ],
  "safeNextSteps": [
    "15 to 30 word learning or prevention point 1",
    "15 to 30 word learning or prevention point 2",
    "15 to 30 word learning or prevention point 3",
    "15 to 30 word learning or prevention point 4",
    "15 to 30 word learning or prevention point 5"
  ],
  "whatToAvoid": [
    "15 to 30 word common mistake or myth 1",
    "15 to 30 word common mistake or myth 2",
    "15 to 30 word common mistake or myth 3",
    "15 to 30 word common mistake or myth 4"
  ],
  "redFlags": [
    "clear serious sign 1",
    "clear serious sign 2",
    "clear serious sign 3",
    "clear serious sign 4",
    "clear serious sign 5"
  ],
  "doctorWarning": "30 to 60 word clear doctor consultation warning",
  "hinglishAnswer": "minimum 150 words simple Hindi/Hinglish explanation",
  "detailedAnswer": "minimum 500 words detailed educational safe answer"
}
`;
}

function createDefaultDetailedAnswer(mode) {
  if (mode === "medicine_safety_checker") {
    return `यह detailed answer medicine safety के लिए है, final prescription या exact dose के लिए नहीं। Medicine लेते समय सबसे important बात यह है कि हर व्यक्ति की age, weight, existing disease, allergy history, pregnancy status, liver/kidney condition, और current medicines अलग-अलग होती हैं। इसलिए कोई medicine एक व्यक्ति के लिए ठीक हो सकती है, लेकिन दूसरे व्यक्ति के लिए unsafe भी हो सकती है। खासकर children, elderly people, pregnant persons, liver disease, kidney disease, diabetes, BP, asthma, heart disease, या chronic illness वाले users को medicine लेने से पहले doctor या pharmacist से confirm करना चाहिए।

कई बार लोग fever, cold, cough, headache, body pain या allergy में over-the-counter medicines ले लेते हैं। Problem तब होती है जब दो अलग-अलग medicines में same ingredient हो। Example के लिए कई cold/flu medicines में paracetamol या acetaminophen already मिला होता है। अगर कोई व्यक्ति अलग से paracetamol भी ले ले, तो accidental overdose का risk बढ़ सकता है। इसी तरह painkillers, sleeping pills, antibiotics, allergy medicines, cough syrups, acidity medicines, और blood pressure/diabetes medicines को बिना advice mix करना risky हो सकता है।

Medicine safety में सबसे जरूरी steps हैं: medicine का नाम पढ़ना, active ingredient check करना, expiry date देखना, current medicines की list बनाना, allergy history याद रखना, और doctor/pharmacist को पूरी information देना। अगर medicine child को देनी है, तो extra सावधानी जरूरी है क्योंकि child dose age और weight पर depend करती है। Exact dose AI से नहीं लेनी चाहिए। Pharmacist या pediatrician से confirm करना safe approach है।

Avoid यह करना चाहिए कि friend, internet, social media, या old prescription देखकर medicine शुरू कर दी जाए। किसी और की prescription अपनी condition में use करना गलत हो सकता है। Antibiotics को खुद से start/stop करना भी unsafe है क्योंकि इससे resistance और incomplete treatment का risk बढ़ सकता है। Painkillers को frequent लेना liver, kidney, stomach bleeding या BP issues का risk बढ़ा सकता है।

Red flags में severe allergy, breathing difficulty, swollen face/tongue, fainting, severe vomiting, confusion, extreme sleepiness, seizure, overdose, suicidal thoughts, या poison exposure शामिल हैं। ऐसे case में wait नहीं करना चाहिए। तुरंत emergency medical help लेनी चाहिए। यह app सिर्फ safe guidance देता है, doctor का replacement नहीं है। सही medicine, dose, duration, और interaction check के लिए qualified doctor या pharmacist से consultation जरूरी है।`;
  }

  if (mode === "knowledge_simplifier") {
    return `यह detailed answer health/science topic को simple way में समझाने के लिए है, final diagnosis या treatment plan के लिए नहीं। किसी भी health topic को समझते समय यह याद रखना जरूरी है कि body बहुत complex होती है और एक ही symptom या condition के पीछे कई possible reasons हो सकते हैं। इसलिए educational knowledge useful है, लेकिन self-diagnosis करना safe नहीं होता। अगर symptoms हैं, बार-बार हो रहे हैं, severe हैं, या daily life disturb कर रहे हैं, तो doctor से consult करना जरूरी है।

Health topics जैसे diabetes, blood pressure, infection, fever, antibiotics, immunity, dehydration, allergy, acidity, anemia, thyroid, asthma या cholesterol को समझना इसलिए important है क्योंकि यह हमें body के signals पहचानने में help करता है। Example के लिए diabetes का basic meaning है blood sugar level का लंबे समय तक normal से ज्यादा रहना। यह insulin की कमी, insulin resistance, lifestyle, family history, weight, diet, physical inactivity या other health factors से जुड़ सकता है। लेकिन diabetes confirm करने के लिए blood tests और doctor evaluation जरूरी होते हैं।

किसी भी health concept को समझने का safe तरीका है: पहले उसका simple meaning जानना, फिर body पर उसका effect समझना, फिर prevention और red flags सीखना। Prevention में balanced diet, regular physical activity, enough sleep, hydration, stress control, routine check-up, और harmful habits से बचना शामिल हो सकता है। लेकिन prevention points general होते हैं; हर व्यक्ति के लिए exact advice अलग हो सकती है।

Common mistake यह होती है कि लोग symptoms देखकर तुरंत conclusion निकाल लेते हैं। Example के लिए fatigue या weakness केवल diabetes से नहीं, बल्कि anemia, sleep issue, stress, infection, dehydration, thyroid problem, poor diet या कई other reasons से भी हो सकती है। इसलिए एक symptom को एक disease से directly जोड़ना सही नहीं है। इसी तरह fever हमेशा bacterial infection नहीं होता, इसलिए antibiotics खुद से लेना unsafe हो सकता है।

Red flags में severe chest pain, breathing difficulty, fainting, confusion, very high fever, dehydration, severe weakness, repeated vomiting, severe abdominal pain, stroke-like symptoms, severe allergic reaction, overdose risk, या suicidal thoughts शामिल हैं। ऐसे signs होने पर normal online guidance काफी नहीं है। तुरंत medical help लेनी चाहिए।

यह app health knowledge को easy बनाने के लिए है। इसका उद्देश्य user को जागरूक करना, unsafe self-medication से बचाना, red flags समझाना, और सही समय पर doctor consultation की सलाह देना है। Final diagnosis, tests, prescription, medicine dosage, और treatment plan के लिए qualified medical professional की advice जरूरी है।`;
  }

  return `यह detailed answer safe first-level symptom guidance के लिए है, final diagnosis या treatment plan के लिए नहीं। User ने जो symptoms बताए हैं, उन्हें समझने के लिए सबसे पहले यह याद रखना जरूरी है कि एक ही symptom के कई possible causes हो सकते हैं। Fever, headache, body pain, cough, stomach pain, weakness, dizziness, vomiting, chest discomfort, breathing issue, या skin reaction जैसे symptoms कई अलग-अलग कारणों से हो सकते हैं। इसलिए केवल symptoms देखकर final disease बताना safe नहीं होता। इस app का काम user को awareness देना, red flags पहचानने में मदद करना, unsafe self-medication से बचाना, और सही समय पर doctor consultation के लिए guide करना है।

अगर symptoms mild हैं, जैसे हल्का fever, हल्का headache, body pain, tiredness, या सामान्य cold-like symptoms, तो user को rest, hydration, light food, temperature monitoring, और symptoms की duration पर ध्यान देना चाहिए। लेकिन इसका मतलब यह नहीं कि हर case घर पर manage किया जा सकता है। Age group, severity, duration, existing conditions, pregnancy, child age, elderly status, current medicines, और symptom progression बहुत important factors हैं। अगर symptoms 24-48 hours में improve नहीं होते, बार-बार return होते हैं, या worsen होते हैं, तो doctor से consult करना चाहिए।

Possible causes में viral infection, seasonal flu, dehydration, stress, sleep problem, digestive issue, allergy, bacterial infection, medicine side effect, या chronic condition flare-up जैसी possibilities हो सकती हैं। लेकिन exact cause tests, physical examination, medical history, और doctor evaluation से ही clear होता है। इसलिए AI answer को diagnosis की तरह use नहीं करना चाहिए।

Safe next steps में symptoms का record रखना helpful होता है। User temperature, pain level, weakness, appetite, urine frequency, breathing, cough, vomiting, stool changes, rash, या medicine intake note कर सकता है। Hydration maintain करना, rest लेना, heavy activity avoid करना, और balanced light diet लेना general supportive steps हो सकते हैं। लेकिन medicine बिना doctor या pharmacist advice के start, repeat, combine, या dose change नहीं करनी चाहिए।

What to avoid में सबसे important है self-medication। Internet, friend, old prescription, या social media advice के आधार पर antibiotics, painkillers, steroids, sleeping pills, cough syrups, या multiple medicines लेना unsafe हो सकता है। Children, elderly people, pregnant persons, और liver/kidney/heart/diabetes/BP patients में extra caution जरूरी है।

Red flags को ignore नहीं करना चाहिए। Chest pain, breathing difficulty, fainting, severe bleeding, confusion, stroke-like symptoms, very high fever, dehydration, repeated vomiting, severe weakness, seizure, overdose risk, suicidal thoughts, pregnancy bleeding, baby movement कम होना, या child not responding normally जैसे signs emergency हो सकते हैं। ऐसे case में तुरंत emergency medical help या nearby hospital contact करना चाहिए।

यह app doctor का replacement नहीं है। यह केवल safe first-level guidance देता है। सही diagnosis, tests, medicine, dose, treatment duration, और follow-up plan के लिए qualified medical professional से consultation जरूरी है।`;
}

function forceDetailedFallback(aiResponse, mode) {
  if (!aiResponse) return aiResponse;

  if (!Array.isArray(aiResponse.possibleCauses)) {
    aiResponse.possibleCauses = [];
  }

  if (!Array.isArray(aiResponse.safeNextSteps)) {
    aiResponse.safeNextSteps = [];
  }

  if (!Array.isArray(aiResponse.whatToAvoid)) {
    aiResponse.whatToAvoid = [];
  }

  if (!Array.isArray(aiResponse.redFlags)) {
    aiResponse.redFlags = [];
  }

  if (!aiResponse.doctorWarning || aiResponse.doctorWarning.length < 80) {
    aiResponse.doctorWarning =
      "This is not a final diagnosis or prescription. Please consult a qualified doctor or pharmacist for proper medical advice, especially if symptoms continue, worsen, or involve children, pregnancy, elderly people, chronic disease, overdose, or severe reaction.";
  }

  if (!aiResponse.hinglishAnswer || aiResponse.hinglishAnswer.length < 350) {
    aiResponse.hinglishAnswer =
      "Yeh answer sirf safe first-level guidance ke liye hai. Isko final diagnosis ya treatment plan na samjhein. Ek hi symptom ke kai causes ho sakte hain, isliye doctor consultation important hai. Agar symptoms mild hain to rest, hydration, monitoring aur safe care help kar sakti hai. Lekin chest pain, breathing problem, fainting, severe weakness, high fever, dehydration, overdose, suicidal thoughts, pregnancy emergency, ya child emergency jaise signs ho to turant medical help lein. Medicine khud se start, mix, repeat, ya dose change na karein.";
  }

  if (!aiResponse.detailedAnswer || aiResponse.detailedAnswer.length < 2500) {
    aiResponse.detailedAnswer = createDefaultDetailedAnswer(mode);
  }

  if (mode === "symptom_guidance") {
    if (aiResponse.possibleCauses.length < 4) {
      aiResponse.possibleCauses.push(
        "Viral infection, seasonal flu, dehydration, stress, sleep disturbance, or another common illness may cause similar symptoms.",
        "Exact cause cannot be confirmed without medical history, physical examination, and sometimes basic tests by a qualified doctor.",
        "Existing conditions, age group, duration, severity, and current medicines can change the seriousness of symptoms.",
        "If symptoms worsen or do not improve, doctor consultation becomes more important than home-level observation."
      );
    }

    if (aiResponse.safeNextSteps.length < 5) {
      aiResponse.safeNextSteps.push(
        "Symptoms ko next 24 to 48 hours tak carefully monitor karein aur temperature, pain level, hydration aur weakness ka record rakhein.",
        "Paani, ORS, light food aur proper rest par focus karein, lekin severe symptoms ho to ghar par wait na karein.",
        "Agar fever high ho, pain badhe, breathing issue aaye, confusion ho, ya weakness zyada lage, to doctor se jaldi consult karein.",
        "Current medicines, allergies, existing conditions aur symptom duration doctor ko clearly batayein.",
        "Emergency red flags appear hone par nearby hospital ya emergency service se immediately contact karein."
      );
    }

    if (aiResponse.whatToAvoid.length < 4) {
      aiResponse.whatToAvoid.push(
        "Doctor ya pharmacist ki advice ke bina antibiotics, steroids, strong painkillers ya multiple medicines use na karein.",
        "Symptoms improve na hone par bhi sirf home remedies par depend karke medical care delay na karein.",
        "Children, pregnancy, elderly ya chronic disease cases me casual self-treatment avoid karein.",
        "Severe red flags ko normal weakness, gas, stress, ya seasonal illness samajh kar ignore na karein."
      );
    }
  }

  if (mode === "medicine_safety_checker") {
    if (aiResponse.possibleCauses.length < 4) {
      aiResponse.possibleCauses.push(
        "Two medicines may contain the same active ingredient, increasing accidental overdose risk without the user realizing it.",
        "Some medicines can interact with BP, diabetes, heart, liver, kidney, allergy, or pregnancy-related conditions.",
        "Children and elderly people often need special safety review because their bodies process medicines differently.",
        "Old prescriptions or advice from friends may not be safe for the current condition or age group."
      );
    }

    if (aiResponse.safeNextSteps.length < 5) {
      aiResponse.safeNextSteps.push(
        "Medicine ka exact name, active ingredient, strength, and current medicines list pharmacist ya doctor ko clearly batayein.",
        "Same ingredient wali do medicines ek saath lene se pehle pharmacist se confirm karein.",
        "Child, elderly, pregnant person, liver/kidney patient, ya chronic disease patient me professional advice zaroor lein.",
        "Allergy history, previous reactions, and existing illness doctor ko batana medicine safety ke liye important hai.",
        "Overdose, severe allergy, fainting, breathing issue, or confusion ho to emergency medical help lein."
      );
    }

    if (aiResponse.whatToAvoid.length < 5) {
      aiResponse.whatToAvoid.push(
        "Same ingredient wali do medicines ek saath bina pharmacist se confirm kiye na lein.",
        "Child, elderly, pregnant person, liver/kidney patient, ya chronic disease patient me medicine khud se start na karein.",
        "Internet ya friend ke advice par dose change, repeat, ya combine na karein.",
        "Old prescription ko new illness ke liye automatically safe maan kar use na karein.",
        "Overdose symptoms ya severe reaction ke baad ghar par wait karke risk na lein."
      );
    }
  }

  if (mode === "knowledge_simplifier") {
    if (aiResponse.possibleCauses.length < 4) {
      aiResponse.possibleCauses.push(
        "This topic may be related to lifestyle, body function, infection, hormones, immunity, genetics, or long-term health patterns.",
        "One health concept can have different meanings depending on symptoms, age, medical history, and test results.",
        "Understanding the topic helps awareness, but confirmation usually needs doctor evaluation or appropriate tests.",
        "Prevention and early awareness can reduce risk, but self-diagnosis or self-treatment can be unsafe."
      );
    }

    if (aiResponse.safeNextSteps.length < 5) {
      aiResponse.safeNextSteps.push(
        "Topic ko basic level par samjhein aur symptoms hone par self-diagnosis karne ke bajay doctor se confirm karein.",
        "Healthy lifestyle, balanced diet, physical activity, sleep, hydration and regular check-up jaise general prevention steps follow karein.",
        "Agar related symptoms frequent, severe, or long-term ho rahe hain to medical professional se evaluation karayein.",
        "Reliable sources, doctor advice, and proper tests ko random online information se zyada priority dein.",
        "Red flag symptoms appear hone par delay na karein and immediate medical care seek karein."
      );
    }

    if (aiResponse.whatToAvoid.length < 4) {
      aiResponse.whatToAvoid.push(
        "Ek symptom ko directly ek disease samajh kar self-diagnosis na karein.",
        "Medicines, supplements, antibiotics, or strong remedies bina professional advice ke start na karein.",
        "Social media myths, half knowledge, or old prescriptions par depend na karein.",
        "Serious symptoms ko normal weakness ya routine problem samajh kar ignore na karein."
      );
    }
  }

  if (aiResponse.redFlags.length < 5) {
    aiResponse.redFlags.push(
      "Chest pain, chest pressure, or pain spreading to arm, jaw, back, or shoulder.",
      "Breathing difficulty, blue lips, severe wheezing, or inability to speak properly.",
      "Fainting, confusion, seizure, one-sided weakness, face drooping, or slurred speech.",
      "Severe bleeding, poisoning, overdose, suicidal thoughts, or severe allergic reaction.",
      "Very high fever, dehydration signs, pregnancy emergency, or child not responding normally."
    );
  }

  return aiResponse;
}

async function symptomGuide(req, res) {
  const data = req.body;

  if (!data.symptoms || !data.ageGroup || !data.duration || !data.severity) {
    return res.status(400).json({
      success: false,
      message:
        "Symptoms, age group, duration, and severity are required fields.",
    });
  }

  const combinedText = `
    ${data.symptoms}
    ${data.existingConditions || ""}
    ${data.currentMedicines || ""}
  `;

  const emergencyResult = detectEmergency(combinedText);

  const prompt = buildSymptomPrompt(data, emergencyResult);
  let aiResponse = await callAIModel(prompt, "symptom_guidance");

  aiResponse = forceDetailedFallback(aiResponse, "symptom_guidance");

  if (emergencyResult.isEmergency) {
    aiResponse.riskLevel = "Emergency";
    aiResponse.emergencyDetected = true;
    aiResponse.emergencyMessage = emergencyResult.emergencyMessage;
    aiResponse.matchedEmergencyKeywords = emergencyResult.matchedKeywords;
  } else {
    aiResponse.emergencyDetected = false;
  }

  return res.json(aiResponse);
}

async function medicineCheck(req, res) {
  const data = req.body;

  if (!data.question) {
    return res.status(400).json({
      success: false,
      message: "Medicine question is required.",
    });
  }

  const emergencyResult = detectEmergency(data.question);

  const prompt = buildMedicinePrompt(data, emergencyResult);
  let aiResponse = await callAIModel(prompt, "medicine_safety_checker");

  aiResponse = forceDetailedFallback(aiResponse, "medicine_safety_checker");

  if (emergencyResult.isEmergency) {
    aiResponse.riskLevel = "Emergency";
    aiResponse.emergencyDetected = true;
    aiResponse.emergencyMessage = emergencyResult.emergencyMessage;
    aiResponse.matchedEmergencyKeywords = emergencyResult.matchedKeywords;
  } else {
    aiResponse.emergencyDetected = false;
  }

  return res.json(aiResponse);
}

async function knowledgeSimplifier(req, res) {
  const data = req.body;

  if (!data.topic) {
    return res.status(400).json({
      success: false,
      message: "Health/science topic is required.",
    });
  }

  const prompt = buildKnowledgePrompt(data);
  let aiResponse = await callAIModel(prompt, "knowledge_simplifier");

  aiResponse = forceDetailedFallback(aiResponse, "knowledge_simplifier");

  return res.json({
    ...aiResponse,
    emergencyDetected: false,
  });
}

module.exports = {
  symptomGuide,
  medicineCheck,
  knowledgeSimplifier,
};  