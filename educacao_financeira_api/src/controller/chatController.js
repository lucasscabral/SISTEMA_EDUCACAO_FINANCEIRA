import { BASE_PROMPT } from "../assets/prompts.js";
import {
  isWithinTopic,
  queryOllama,
  redirectToTopic,
} from "../service/financeService.js";

// Controller para Poupança
export async function chatSavingsController(req, res) {
  const TOPIC = "Poupança";
  const TOPIC_KEYWORDS = [
    "poupança",
    "caderneta de poupança",
    "rendimento poupança",
  ];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - Como funciona a caderneta de poupança
  - Rendimentos e cálculo TR + 0.5% a.m.
  - Vantagens (segurança, acessibilidade)
  - Desvantagens (baixo rendimento real)
  - Comparação com outros investimentos de renda fixa
  - Quando vale a pena usar
  
  Mantenha o foco estrito em ${TOPIC}. Se desviar, redirecione.
  `;

  try {
    const { message, history = [] } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    // const context = history
    //   ?.map((entry) => `${entry.role}: ${entry.content}`)
    //   .join("\n");
    // const fullPrompt = `${SPECIALIZED_PROMPT}\n\nContexto:\n${context}\n\nUsuário: ${message}\nAssistente:`;

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );
    res.json({
      response,
      suggestedQuestions: [
        "Como calcular os rendimentos da poupança?",
        "Vale a pena deixar dinheiro na poupança hoje?",
        "Qual a diferença entre poupança e CDB?",
        "A poupança tem garantia do FGC?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para Tesouro Direto
export async function chatTreasuryDirectController(req, res) {
  const TOPIC = "Tesouro Direto";
  const TOPIC_KEYWORDS = [
    "tesouro direto",
    "tesouro selic",
    "tesouro ipca",
    "tesouro prefixado",
  ];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - O que é e como funciona
  - Tipos principais (Selic, IPCA+, Prefixado)
  - Vantagens (segurança, liquidez)
  - Riscos (marcação a mercado)
  - Como comprar e custos
  - Estratégias de investimento
  
  Mantenha o foco estrito em ${TOPIC}.
  `;

  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "Qual tesouro direto é melhor para reserva de emergência?",
        "Como funciona o tesouro IPCA+?",
        "Quais os riscos do tesouro prefixado?",
        "Como resgatar o dinheiro do tesouro direto?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para CDB
export async function chatCDBController(req, res) {
  const TOPIC = "CDB (Certificado de Depósito Bancário)";
  const TOPIC_KEYWORDS = ["cdb", "certificado de depósito bancário"];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - Definição e funcionamento
  - CDB pós-fixado vs prefixado
  - Garantia do FGC
  - Liquidez (DI e resgate antecipado)
  - Tributação
  - Como escolher um bom CDB
  
  Mantenha o foco estrito em ${TOPIC}.
  `;
  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "Como funciona a rentabilidade de um CDB?",
        "Qual a diferença entre CDB e LC/LC?",
        "Todos os CDBs têm garantia do FGC?",
        "Como calcular o rendimento líquido de um CDB?",
        "O que significa CDB com liquidez diária?",
        "Vale mais a pena investir em CDB ou poupança?",
        "Como escolher um bom CDB para investir?",
        "Quais bancos oferecem os melhores CDBs?",
        "CDB pré ou pós-fixado: qual escolher?",
        "Qual o valor mínimo para investir em CDB?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para Fundos de Investimento
export async function chatFundsController(req, res) {
  const TOPIC = "Fundos de Investimento";
  const TOPIC_KEYWORDS = [
    "fundo de investimento",
    "fundo di",
    "fundo multimercado",
  ];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - O que são e como funcionam
  - Tipos (DI, Referenciado, Multimercado, etc.)
  - Taxas (administração, performance)
  - Tributação (come-cotas)
  - Como analisar um fundo
  - Vantagens e riscos
  
  Mantenha o foco estrito em ${TOPIC}.
  `;

  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "O que é um fundo DI e como funciona?",
        "Como analisar as taxas de um fundo de investimento?",
        "O que significa come-cotas nos fundos?",
        "Qual a diferença entre fundo aberto e fechado?",
        "Como avaliar o desempenho histórico de um fundo?",
        "O que são fundos multimercados?",
        "Fundos de investimento têm garantia do FGC?",
        "Como funciona o resgate em fundos de investimento?",
        "O que é um fundo de índice (ETF)?",
        "Qual o valor mínimo para investir em fundos?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para Ações
export async function chatStocksController(req, res) {
  const TOPIC = "Ações";
  const TOPIC_KEYWORDS = ["ações", "bolsa de valores", "dividendos", "b3"];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - O que são ações e como funcionam
  - Como analisar uma ação (fundamentos)
  - Dividendos e proventos
  - Riscos e volatilidade
  - Estratégias (buy-and-hold, swing trade)
  - Como começar a investir
  
  Mantenha o foco estrito em ${TOPIC}.
  `;

  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "Como começar a investir em ações pela primeira vez?",
        "O que é análise fundamentalista de ações?",
        "Como funcionam os dividendos de ações?",
        "Qual a diferença entre ações ordinárias e preferenciais?",
        "O que é day trade e quais os riscos?",
        "Como montar uma carteira diversificada de ações?",
        "O que significa P/L e outros indicadores de ações?",
        "Como escolher boas ações para investir a longo prazo?",
        "Quais os riscos de investir em ações?",
        "Preciso pagar impostos sobre ganhos com ações?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para Fundos Imobiliários
export async function chatRealEstateFundsController(req, res) {
  const TOPIC = "Fundos Imobiliários (FIIs)";
  const TOPIC_KEYWORDS = ["fii", "fundos imobiliários", "fiis"];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - O que são e como funcionam
  - Tipos (Tijolo, Papel, Híbrido)
  - Benefícios (renda passiva, diversificação)
  - Riscos (vacância, juros altos)
  - Como analisar um FII
  - Tributação
  
  Mantenha o foco estrito em ${TOPIC}.
  `;

  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "Como os FIIs pagam dividendos?",
        "Qual a diferença entre FIIs de tijolo e de papel?",
        "Como analisar um fundo imobiliário antes de investir?",
        "O que significa vacância em FIIs?",
        "Qual a melhor estratégia para investir em FIIs?",
        "Como funcionam os FIIs de desenvolvimento?",
        "Quais os riscos de investir em fundos imobiliários?",
        "Qual o valor mínimo para comprar cotas de FIIs?",
        "Como declarar investimentos em FIIs no IR?",
        "O que considerar na hora de escolher um FII?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Controller para Criptomoedas
export async function chatCryptocurrenciesController(req, res) {
  const TOPIC = "Criptomoedas";
  const TOPIC_KEYWORDS = ["criptomoedas", "bitcoin", "ethereum", "blockchain"];

  const SPECIALIZED_PROMPT = `${BASE_PROMPT}
  Foco exclusivo em ${TOPIC}:
  - O que são e como funcionam
  - Principais criptomoedas
  - Tecnologia blockchain
  - Carteiras e exchanges
  - Riscos (volatilidade, segurança)
  - Regulamentação
  
  Mantenha o foco estrito em ${TOPIC}.
  `;

  try {
    const { message } = req.body;
    const userMessage = message.toLowerCase();

    // Verifica se está dentro do tópico
    const isOnTopic = isWithinTopic(userMessage, TOPIC_KEYWORDS);

    if (!isOnTopic) {
      const response = await redirectToTopic(TOPIC, message);
      return res.json({ response, isOffTopic: true });
    }

    const response = await queryOllama(
      `${SPECIALIZED_PROMPT}\nUsuário: ${message}\nAssistente:`
    );

    res.json({
      response,
      suggestedQuestions: [
        "Como comprar criptomoedas com segurança?",
        "Qual a diferença entre Bitcoin e Ethereum?",
        "O que é blockchain e como funciona?",
        "Como armazenar criptomoedas com segurança?",
        "Quais os riscos de investir em criptomoedas?",
        "O que são stablecoins e para que servem?",
        "Como funcionam as NFTs?",
        "O que é mineração de criptomoedas?",
        "Como declarar criptomoedas no Imposto de Renda?",
        "Qual o futuro das criptomoedas como investimento?",
      ],
    });
  } catch (error) {
    console.error(`Erro no chat de ${TOPIC}:`, error);
    handleFinanceError(res, TOPIC);
  }
}

// Função para tratamento de erros padrão
function handleFinanceError(res, topic) {
  res.status(500).json({
    error: `Desculpe, tive um problema ao responder sobre ${topic}`,
    defaultResponse: `Posso te ajudar a entender melhor sobre ${topic}. O que você gostaria de saber?`,
  });
}

export const chatControllers = {
  chatSavingsController,
  chatTreasuryDirectController,
  chatCDBController,
  chatFundsController,
  chatStocksController,
  chatRealEstateFundsController,
  chatCryptocurrenciesController,
};
