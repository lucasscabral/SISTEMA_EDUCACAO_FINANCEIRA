import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();
const server = express();
server.use(cors());
server.use(express.json());

server.use("/api/financa", chatRoutes);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Servidor de educação financeira rodando na porta ${PORT}`);
});
