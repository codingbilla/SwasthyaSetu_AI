import { useState } from "react";
import Header from "./components/Header";
import SymptomGuide from "./components/SymptomGuide";
import MedicineChecker from "./components/MedicineChecker";
import KnowledgeSimplifier from "./components/KnowledgeSimplifier";
import { HeartPulse, Pill, BookOpenCheck } from "lucide-react";

function App() {
  const [activeTab, setActiveTab] = useState("symptoms");

  return (
    <div>
      <Header />

      <main className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-11">
            <div className="tab-card p-2 mb-4">
              <div className="row g-2">
                <div className="col-md-4">
                  <button
                    className={`tab-button ${
                      activeTab === "symptoms" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("symptoms")}
                  >
                    <HeartPulse size={20} />
                    Symptom Guidance
                  </button>
                </div>

                <div className="col-md-4">
                  <button
                    className={`tab-button ${
                      activeTab === "medicine" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("medicine")}
                  >
                    <Pill size={20} />
                    Medicine Safety
                  </button>
                </div>

                <div className="col-md-4">
                  <button
                    className={`tab-button ${
                      activeTab === "knowledge" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("knowledge")}
                  >
                    <BookOpenCheck size={20} />
                    Knowledge Simplifier
                  </button>
                </div>
              </div>
            </div>

            {activeTab === "symptoms" && <SymptomGuide />}
            {activeTab === "medicine" && <MedicineChecker />}
            {activeTab === "knowledge" && <KnowledgeSimplifier />}
          </div>
        </div>
      </main>

      <footer className="footer-section py-4">
        <div className="container text-center">
          <p className="mb-1 fw-semibold">SwasthyaSetu_AI</p>
          <p className="mb-0 small text-muted">
            Built for Gemma 4 Good Hackathon — Health & Sciences Track
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;