import { AlertTriangle } from "lucide-react";

function EmergencyBanner({ result }) {
  if (!result?.emergencyDetected) return null;

  return (
    <div className="alert alert-danger border-0 shadow-sm emergency-alert">
      <div className="d-flex gap-3">
        <AlertTriangle size={34} />
        <div>
          <h4 className="fw-bold mb-2">Emergency Warning Detected</h4>
          <p className="mb-2">
            {result.emergencyMessage ||
              "Emergency red flag detected. Please seek immediate medical help."}
          </p>

          {result.matchedEmergencyKeywords?.length > 0 && (
            <p className="mb-0">
              <strong>Detected keywords:</strong>{" "}
              {result.matchedEmergencyKeywords.join(", ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmergencyBanner;