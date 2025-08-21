import "@/index.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home.tsx";
import AboutTcc from "@/pages/AboutTcc.tsx";
import Investiments from "@/pages/Investiments.tsx";
import { motion } from "framer-motion";
import { useState } from "react";
import InvestimentSelected from "./pages/InvestimentSelected";

const NavLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative px-4 py-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={to} className="font-oswald text-lg relative inline-block">
        {children}
        <motion.div
          className="absolute left-0 -bottom-1 h-[2px] bg-gray-600"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? "100%" : "0%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        />
      </Link>
    </motion.div>
  );
};

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="fixed w-full top-0 z-50 p-4 justify-center flex items-center bg-[#a6dce0] border-b border-gray-500 shadow-lg">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/investimentos">Investimentos</NavLink>
          <NavLink to="/sobre-tcc">Sobre o TCC</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-tcc" element={<AboutTcc />} />
          <Route path="/investimentos" element={<Investiments />} />
          <Route path="/investimentos/:id" element={<InvestimentSelected />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
