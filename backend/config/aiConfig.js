require("dotenv").config();

const aiConfig = {
  activeProvider: process.env.ACTIVE_AI_PROVIDER || "ollama",

  ollama: {
    url: process.env.OLLAMA_URL || "http://localhost:11434/api/generate",
    model: process.env.GEMMA_MODEL || "gemma4:31b-cloud",
  },
};

module.exports = aiConfig;