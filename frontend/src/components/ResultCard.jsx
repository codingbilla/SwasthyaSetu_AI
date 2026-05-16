import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  XCircle,
  Stethoscope,
  Languages,
  FileText,
} from "lucide-react";
import EmergencyBanner from "./EmergencyBanner";

function getRiskBadgeClass(riskLevel) {
  const risk = String(riskLevel || "").toLowerCase();

  if (risk.includes("emergency")) return "bg-danger";
  if (risk.includes("urgent")) return "bg-warning text-dark";
  if (risk.includes("medium")) return "bg-info text-dark";
  if (risk.includes("moderate")) return "bg-success";
  return "bg-success";
}

function ListSection({ title, items, icon }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="result-section">
      <h5 className="fw-bold d-flex align-items-center gap-2">
        {icon}
        {title}
      </h5>

      <ul className="mb-0">
        {items.map((item, index) => (
          <li key={index} className="mb-1">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="mt-4">
      <EmergencyBanner result={result} />

      <div className="card result-card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
            <h3 className="fw-bold mb-0 d-flex align-items-center gap-2">
              <Activity />
              AI Safety Guidance
            </h3>

            <span
              className={`badge fs-6 px-3 py-2 ${getRiskBadgeClass(
                result.riskLevel
              )}`}
            >
              Risk: {result.riskLevel || "Not specified"}
            </span>
          </div>

          {result.provider && (
            <p className="small text-muted mb-3">
              Provider: <strong>{result.provider}</strong>{" "}
              {result.model ? `| Model: ${result.model}` : ""}
            </p>
          )}

          <div className="summary-box mb-4">
            <h5 className="fw-bold">Short Summary</h5>
            <p className="mb-0">{result.shortSummary}</p>
          </div>

          <ListSection
            title="Possible Causes"
            items={result.possibleCauses}
            icon={<Stethoscope size={20} />}
          />

          <ListSection
            title="Safe Next Steps"
            items={result.safeNextSteps}
            icon={<CheckCircle2 size={20} />}
          />

          <ListSection
            title="What To Avoid"
            items={result.whatToAvoid}
            icon={<XCircle size={20} />}
          />

          <ListSection
            title="Red Flag Symptoms"
            items={result.redFlags}
            icon={<AlertTriangle size={20} />}
          />

          <div className="doctor-warning mt-4">
            <h5 className="fw-bold d-flex align-items-center gap-2">
              <ShieldAlert size={20} />
              Doctor Consultation Warning
            </h5>
            <p className="mb-0">{result.doctorWarning}</p>
          </div>

          <div className="hinglish-box mt-4">
            <h5 className="fw-bold d-flex align-items-center gap-2">
              <Languages size={20} />
              Simple Hindi/Hinglish
            </h5>
            <p className="mb-0 detailed-answer-text">
              {result.hinglishAnswer}
            </p>
          </div>

          {result.detailedAnswer && (
            <div className="detailed-answer-box mt-4">
              <h5 className="fw-bold d-flex align-items-center gap-2">
                <FileText size={20} />
                Detailed Answer
              </h5>
              <p className="mb-0 detailed-answer-text">
                {result.detailedAnswer}
              </p>
            </div>
          )}

          {result.rawAiText && (
            <details className="mt-4">
              <summary>Raw AI Output</summary>
              <pre className="raw-output mt-2">{result.rawAiText}</pre>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResultCard;