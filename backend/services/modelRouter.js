const { callOllamaGemma } = require("./ollamaProvider");

async function callAIModel(prompt, mode) {
  return await callOllamaGemma(prompt, mode);
}

module.exports = {
  callAIModel,
};