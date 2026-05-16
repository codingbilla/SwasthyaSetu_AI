import { useState } from "react";
import { Pill } from "lucide-react";
import { checkMedicineSafety } from "../api/healthApi";
import ResultCard from "./ResultCard";

function MedicineChecker() {
  const [formData, setFormData] = useState({
    question: "",
    ageGroup: "",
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
      const data = await checkMedicineSafety(formData);
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        riskLevel: "Medium",
        shortSummary: "Unable to check medicine safety right now.",
        possibleCauses: [],
        safeNextSteps: ["Ask a doctor or pharmacist before taking medicine."],
        whatToAvoid: [
          "Do not take unknown medicines.",
          "Do not mix medicines without medical advice.",
          "Do not overdose.",
        ],
        redFlags: ["Allergy", "Breathing issue", "Overdose", "Severe reaction"],
        doctorWarning:
          "Always consult a doctor or pharmacist before taking or mixing medicines.",
        hinglishAnswer:
          "Medicine lene se pehle doctor ya pharmacist se confirm karein. Khud se dose ya combination mat lein.",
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
            <Pill />
            Medicine Safety Checker
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Medicine Name or Question
              </label>
              <textarea
                className="form-control"
                name="question"
                rows="4"
                placeholder="Example: Can I take paracetamol with cold medicine?"
                value={formData.question}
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
                >
                  <option value="">Select Optional</option>
                  <option>Child</option>
                  <option>Teenager</option>
                  <option>Adult</option>
                  <option>Elderly</option>
                  <option>Pregnant Person</option>
                </select>
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">
                  Existing Conditions
                </label>
                <input
                  className="form-control"
                  name="existingConditions"
                  placeholder="Example: BP, diabetes"
                  value={formData.existingConditions}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label fw-semibold">
                  Current Medicines
                </label>
                <input
                  className="form-control"
                  name="currentMedicines"
                  placeholder="Example: BP medicine"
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
              {loading ? "Checking Safety..." : "Check Medicine Safety"}
            </button>
          </form>
        </div>
      </div>

      <ResultCard result={result} />
    </div>
  );
}

export default MedicineChecker;