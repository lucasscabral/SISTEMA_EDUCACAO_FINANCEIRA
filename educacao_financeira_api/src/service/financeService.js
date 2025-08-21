import axios from "axios";
// Função para redirecionar para o tópico principal
export async function redirectToTopic(topic, userQuestion) {
  return (
    `Antes de responder sobre "${userQuestion}", gostaria de lembrar que estamos focando em ${topic}. ` +
    `Posso te explicar como funciona, vantagens, riscos e como investir. ` +
    `O que você gostaria de saber especificamente sobre ${topic}?`
  );
}
// Verifica se está dentro do tópico
export function isWithinTopic(userMessage, topicKeywords) {
  return topicKeywords.some((keyword) => userMessage.includes(keyword));
}

// Função auxiliar para comunicação com Ollama
export async function queryOllama(prompt, model = "llama3.2") {
  const response = await axios.post("http://localhost:11434/api/generate", {
    model,
    prompt,
    stream: false, // Mantenha false para respostas completas
    options: {
      temperature: 0.7, // Reduza para respostas mais diretas (0.5-0.8)
      num_ctx: 2048, // Contexto menor = mais rápido (512-2048)
      num_predict: 300, // Limite de tokens de resposta
      numGpuLayers: 40, // Usar GPU se disponível
      seed: 42, // Para reprodutibilidade
      top_k: 40, // Reduza a aleatoriedade
      top_p: 0.9, // Balance entre criatividade/velocidade
      repeat_penalty: 1.1, // Penalidade de repetição
    },
  });
  return response.data.response;
}
