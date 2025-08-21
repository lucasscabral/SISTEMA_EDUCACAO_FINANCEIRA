import api from "@/api/api";
import ChatBot from "@/components/ChatBot";
import { investimentos } from "@/utils/investiments";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

interface Message {
  sender: "user" | "bot";
  suggestion?: string[];
  text: string;
}

export default function InvestimentSelected() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const { id } = useParams<{ id: string }>();
  const investiment = investimentos.find((inv) => inv.id === Number(id));
  const chatRef = useRef<HTMLDivElement | null>(null);

  // Scroll automático para o final
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleWithInputChat = async () => {
    if (!input.trim()) return;

    // Adiciona a mensagem do usuário
    const newMessage: Message = { sender: "user", text: input };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post(`${investiment?.route}`, {
        message: input,
        history: messages,
      });

      // Adiciona a resposta do bot
      const botMessage: Message = {
        sender: "bot",
        text: response.data.response,
        suggestion: response.data.suggestedQuestions,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        sender: "bot",
        text: "Desculpe, ocorreu um erro ao buscar a resposta. 😥",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 flex flex-col items-center mt-14 bg-gray-100 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Saiba mais sobre{" "}
        <span className="text-blue-700">{investiment?.title}</span>
      </h1>

      {/* Container do Chat */}
      <ChatBot
        messages={messages}
        loading={loading}
        chatRef={chatRef}
        investiment={investiment}
      />

      {/* Input do Chat */}
      <div className="mt-4 flex w-full">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleWithInputChat()}
          className="flex-1 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder={`Pergunte sobre ${investiment?.title}...`}
        />
        <button
          onClick={handleWithInputChat}
          disabled={loading}
          className="ml-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
