import logo from "../assets/logo.png";
import { ShieldPlus } from "lucide-react";

function Header() {
  return (
    <header className="app-header shadow-sm">
      <div className="container py-3">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <img src={logo} alt="SwasthyaSetu_AI Logo" className="app-logo" />

            <div>
              <h1 className="mb-1 fw-bold app-title">SwasthyaSetu_AI</h1>
              <p className="mb-0 app-tagline">
                Understand symptoms safely. Act wisely.
              </p>
            </div>
          </div>

          <div className="header-tech-box text-center text-md-end">
            <div className="header-badge d-inline-flex align-items-center gap-2">
              <ShieldPlus size={18} />
              <span>Gemma 4 Powered Safe Health Assistant</span>
            </div>

            <p className="header-tech-line mb-0 mt-2">
              Built with Ollama now · Future-ready for Cactus, LiteRT, llama.cpp
              &amp; Unsloth
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;