import ImageChatBot from "@/assets/images/chatbot-imagem.png"; // Import the chatbot image

export default function ChatBot({
  messages,
  loading,
  chatRef,
  investiment,
}: {
  messages: { text: string; sender: "user" | "bot"; suggestion?: string[] }[];
  loading: boolean;
  chatRef: React.RefObject<HTMLDivElement | null>;
  investiment:
    | { title: string; description: string; image: string }
    | undefined;
}) {
  return (
    <div
      ref={chatRef}
      className="w-full h-[500px] bg-white border border-gray-300 rounded-lg p-4 overflow-y-auto shadow-inner"
    >
      <div className="mb-4 flex flex-col">
        <span>
          Olá! Preparado para aprender mais sobre {investiment?.title}?
        </span>
        <span className="text-blue-500 mt-1">
          Vamos começar com uma simples pergunta:{" "}
          <span className="text-gray-800 font-semibold">
            {" "}
            O que é {investiment?.title}?
          </span>
        </span>
      </div>

      {messages.map((msg, index) => (
        <div
          key={index}
          className={`mb-3 flex ${
            msg.sender === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`px-4 py-2 rounded-lg max-w-[70%] text-sm ${
              msg.sender === "user"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-gray-200 text-gray-800 rounded-bl-none"
            }`}
          >
            {msg.text}
            {msg.sender === "bot" && (
              <div className="flex flex-col mt-2">
                <span className="text-blue-600 text-lg">
                  Sugestões de perguntas:
                </span>
                {msg.suggestion?.map((suggestion, idx) => (
                  <span className="text-gray-00 text-sm" key={idx}>
                    {suggestion}
                    <br />
                  </span>
                ))}
              </div>
            )}
          </div>
          {msg.sender === "bot" && (
            <div className="flex items-center">
              <img
                src={ImageChatBot}
                alt="Bot Avatar"
                className="w-8 h-8 rounded-full mr-2"
              />
              <span className="text-gray-500 text-sm">Bot</span>
            </div>
          )}
        </div>
      ))}

      {/* Loader enquanto espera resposta */}
      {loading && (
        <div className="flex justify-start mb-3">
          <div className="bg-gray-200 text-gray-600 px-4 py-2 rounded-lg rounded-bl-none text-sm">
            Digitando...
          </div>
        </div>
      )}
    </div>
  );
}
