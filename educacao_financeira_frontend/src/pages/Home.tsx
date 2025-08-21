import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Grafico from "@/assets/images/grafico.png";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <div
        className="min-h-screen bg-[#a6dce0] bg-cover bg-center flex items-center justify-center px-6 z-9999"
        style={{ backgroundImage: `url(${Grafico})` }}
      >
        <div className=" w-full max-w-6xl flex flex-col md:flex-row items-center justify-between gap-10 p-6 rounded-lg ">
          {/* Texto à esquerda */}
          <motion.div
            className="text-center md:text-left max-w-xl"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl font-black text-gray-900 mb-4">
              Aprenda a Investir do Zero
            </h1>
            <p className="text-lg sm:text-xl text-gray-800 mb-6">
              Descubra os 7 principais <br /> investimentos para iniciantes
            </p>
            <Link to="/investimentos">
              <button className="bg-blue-800 text-white px-6 py-3 rounded-md shadow-md hover:bg-blue-900 transition-all duration-300">
                Explorar Investimentos
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
      {/* CONTAINER */}
      <div className="max-w-5xl mx-auto p-6">
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            O que é o Chatbot Educacional de Investimentos?
          </h2>
          <p className="text-lg text-gray-700">
            Este chatbot foi desenvolvido como parte do meu TCC em Sistemas de
            Informação. Ele tem como objetivo ensinar os principais tipos de
            investimentos de forma interativa e didática.
          </p>
        </motion.div>
        <div className="mt-10">
          {/* CARDS com INFORMAÇÕES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-bold mb-2">Renda Fixa</h3>
              <p className="text-gray-700">
                A renda fixa é um tipo de investimento em que você empresta seu
                dinheiro para uma instituição e recebe juros sobre o valor
                emprestado.
              </p>
            </motion.div>
            <motion.div
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-bold mb-2">Ações</h3>
              <p className="text-gray-700">
                Investir em ações significa comprar uma pequena parte de uma
                empresa. O valor das ações pode subir ou descer, dependendo do
                desempenho da empresa.
              </p>
            </motion.div>
            <motion.div
              className="bg-white rounded-lg shadow-md p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-bold mb-2">Fundos Imobiliários</h3>
              <p className="text-gray-700">
                Os fundos imobiliários são uma forma de investir em imóveis sem
                precisar comprar um imóvel físico. Você compra cotas do fundo e
                recebe uma parte dos lucros.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-6 mt-10">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Chatbot Educacional de
            Investimentos. Todos os direitos reservados. Lucas Cabral
          </p>
        </div>
      </footer>
    </>
  );
}
