import {
  Cpu,
  Smartphone,
  Server,
  Activity,
  FlaskConical,
  Route,
} from "lucide-react";

function AwardArchitecture() {
  const awards = [
    {
      icon: <Server />,
      title: "Ollama",
      status: "Active Demo",
      text: "Gemma 4 runs locally through Ollama for private health guidance.",
    },
    {
      icon: <Smartphone />,
      title: "Cactus",
      status: "Future Ready",
      text: "Designed for local-first mobile or wearable model routing.",
    },
    {
      icon: <Activity />,
      title: "LiteRT",
      status: "Future Ready",
      text: "Can be extended for Google AI Edge offline health safety tasks.",
    },
    {
      icon: <Cpu />,
      title: "llama.cpp",
      status: "Future Ready",
      text: "Architecture supports low-resource hardware deployment.",
    },
    {
      icon: <FlaskConical />,
      title: "Unsloth",
      status: "Future Ready",
      text: "Can support a fine-tuned Gemma 4 health safety model.",
    },
  ];

  return (
    <section className="mt-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold d-flex justify-content-center align-items-center gap-2">
          <Route />
          Multi-Award AI Architecture
        </h2>
        <p className="text-muted">
          Built with Ollama now, designed for Cactus, LiteRT, llama.cpp, and
          Unsloth expansion.
        </p>
      </div>

      <div className="row g-3">
        {awards.map((award, index) => (
          <div className="col-md-6 col-lg" key={index}>
            <div className="award-card h-100">
              <div className="award-icon">{award.icon}</div>
              <h5 className="fw-bold mt-3">{award.title}</h5>
              <span className="badge bg-primary mb-2">{award.status}</span>
              <p className="small mb-0">{award.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AwardArchitecture;