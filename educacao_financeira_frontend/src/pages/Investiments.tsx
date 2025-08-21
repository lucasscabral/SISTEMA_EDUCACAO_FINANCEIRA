import { motion } from "framer-motion";
import CardInvestiment from "@/components/CardInvestiment";
import { Link } from "react-router-dom";
import { investimentos } from "@/utils/investiments";

export default function Investiments() {
  return (
    <div className="max-w-7xl mx-auto p-6 flex flex-col items-center mt-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-2xl font-oswald text-gray-700 mb-6 text-center"
      >
        A escolha destes 7 investimentos foi baseada na sua representatividade
        no mercado brasileiro, facilidade de acesso e relevância no contexto da
        educação financeira. Desde opções mais conservadoras, como a poupança,
        até ativos de maior risco como ações e criptomoedas, o objetivo é
        proporcionar uma visão abrangente e acessível para iniciantes
        compreenderem o funcionamento e os perfis de risco de cada modalidade.
      </motion.h1>
      <h2 className="text-2xl font-oswald font-semibold text-gray-900 mb-6 text-center">
        Escolha um tipo de investimento
      </h2>
      <div className="w-5xl flex flex-wrap justify-center gap-6 mt-6">
        {investimentos.map((inv, index) => (
          <Link to={`/investimentos/${inv.id}`} key={inv.id}>
            <CardInvestiment
              title={inv.title}
              description={inv.description}
              image={inv.image}
              index={index}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
