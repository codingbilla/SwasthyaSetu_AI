import axios from "axios";

const API_BASE_URL = "http://localhost:5200/api/health";

export async function getSymptomGuidance(payload) {
  const response = await axios.post(`${API_BASE_URL}/symptom-guide`, payload);
  return response.data;
}

export async function checkMedicineSafety(payload) {
  const response = await axios.post(`${API_BASE_URL}/medicine-check`, payload);
  return response.data;
}

export async function simplifyHealthKnowledge(payload) {
  const response = await axios.post(
    `${API_BASE_URL}/knowledge-simplifier`,
    payload
  );
  return response.data;
}