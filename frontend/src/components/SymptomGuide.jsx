import { useState } from "react";
import { HeartPulse } from "lucide-react";
import { getSymptomGuidance } from "../api/healthApi";
import ResultCard from "./ResultCard";

function SymptomGuide() {
  const [formData, setFormData] = useState({
    symptoms: "",
    ageGroup: "",
    gender: "",
    duration: "",
    severity: "Mild",
    existingConditions: "",
    currentMedicines: "",
    language: "Simple Hinglish",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const data = await getSymptomGuidance(formData);
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        riskLevel: "Medium",
        shortSummary: "Unable to get symptom guidance.",
        possibleCauses: [],
        safeNextSteps: [
          "Check backend server.",
          "Check Ollama model.",
          "Try again.",
        ],
        whatToAvoid: ["Do not delay medical care for serious symptoms."],
        redFlags: ["Chest pain", "Breathing difficulty", "Fainting"],
        doctorWarning:
          "Please consult a qualified doctor for medical advice.",
        hinglishAnswer:
          "Abhi response nahi aa raha hai. Agar symptoms serious hain to doctor se turant contact karein.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <h3 className="fw-bold mb-3 d-flex align-items-center gap-2">
            <HeartPulse />
            Symptom Guidance
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Describe Symptoms</label>
              <textarea
                className="form-control"
                name="symptoms"
                rows="4"
                placeholder="Example: fever, headache, body pain since 2 days..."
                value={formData.symptoms}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">Age Group</label>
                <select
                  className="form-select"
                  name="ageGroup"
                  value={formData.ageGroup}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option>Child</option>
                  <option>Teenager</option>
                  <option>Adult</option>
                  <option>Elderly</option>
                  <option>Pregnant Person</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">Gender Optional</label>
                <select
                  className="form-select"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Prefer not to say</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">Severity</label>
                <select
                  className="form-select"
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                >
                  <option>Mild</option>
                  <option>Moderate</option>
                  <option>Severe</option>
                  <option>Very Severe</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Duration</label>
              <input
                className="form-control"
                name="duration"
                placeholder="Example: 2 days, 1 week, since morning"
                value={formData.duration}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Existing Conditions Optional
                </label>
                <input
                  className="form-control"
                  name="existingConditions"
                  placeholder="Example: diabetes, BP, asthma"
                  value={formData.existingConditions}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-semibold">
                  Current Medicines Optional
                </label>
                <input
                  className="form-control"
                  name="currentMedicines"
                  placeholder="Example: paracetamol, BP medicine"
                  value={formData.currentMedicines}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Preferred Language</label>
              <select
                className="form-select"
                name="language"
                value={formData.language}
                onChange={handleChange}
              >
                <option>Simple Hinglish</option>
                <option>Hindi</option>
                <option>English</option>
              </select>
            </div>

            <button className="btn btn-primary btn-lg w-100" disabled={loading}>
              {loading ? "Generating Safe Guidance..." : "Get Safe Guidance"}
            </button>
          </form>
        </div>
      </div>

      <ResultCard result={result} />
    </div>
  );
}

export default SymptomGuide;