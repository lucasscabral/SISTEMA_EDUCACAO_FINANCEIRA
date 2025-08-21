export default function AboutTcc() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">Sobre o TCC</h2>

      <p className="text-gray-700 mb-4">
        Este TCC tem como objetivo apresentar uma solução interativa para
        auxiliar iniciantes na compreensão dos principais tipos de investimentos
        disponíveis no Brasil...
      </p>

      <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
        Base Teórica
      </h3>
      <ul className="list-disc ml-6 text-gray-700">
        <li>Gustavo Cerbasi - “Mais tempo, mais dinheiro”</li>
        <li>Educação financeira na BNCC</li>
        <li>Relatórios da B3, CVM e IBGE</li>
      </ul>

      <h3 className="text-xl font-semibold text-gray-800 mt-6 mb-2">
        Metodologia
      </h3>
      <p className="text-gray-700">
        A aplicação foi construída com tecnologias web modernas (React, Node,
        Tailwind) e visa facilitar o aprendizado por meio de um chatbot
        temático.
      </p>
    </div>
  );
}
