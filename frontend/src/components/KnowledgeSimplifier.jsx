import { useState } from "react";
import { BookOpenCheck } from "lucide-react";
import { simplifyHealthKnowledge } from "../api/healthApi";
import ResultCard from "./ResultCard";

function KnowledgeSimplifier() {
  const [formData, setFormData] = useState({
    topic: "",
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
      const data = await simplifyHealthKnowledge(formData);
      setResult(data);
    } catch (error) {
      setResult({
        success: false,
        riskLevel: "Low",
        shortSummary: "Unable to simplify this topic right now.",
        possibleCauses: [],
        safeNextSteps: ["Try again later."],
        whatToAvoid: ["Do not use this as diagnosis."],
        redFlags: ["Severe symptoms need doctor consultation."],
        doctorWarning:
          "This is educational information only. Consult a doctor for symptoms.",
        hinglishAnswer:
          "Yeh sirf educational explanation hai. Agar symptoms hain to doctor se consult karein.",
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
            <BookOpenCheck />
            Health Knowledge Simplifier
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                Medical or Science Term
              </label>
              <input
                className="form-control form-control-lg"
                name="topic"
                placeholder="Example: diabetes, BP, fever, antibiotics, infection"
                value={formData.topic}
                onChange={handleChange}
                required
              />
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
              {loading ? "Simplifying..." : "Simplify Topic"}
            </button>
          </form>
        </div>
      </div>

      <ResultCard result={result} />
    </div>
  );
}

export default KnowledgeSimplifier;