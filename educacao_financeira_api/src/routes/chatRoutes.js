import express from "express";
import { chatControllers } from "../controller/chatController.js";

const chatRoutes = express.Router();

chatRoutes.post("/poupanca", chatControllers.chatSavingsController);
chatRoutes.post(
  "/tesouro-direto",
  chatControllers.chatTreasuryDirectController
);
chatRoutes.post("/cdb", chatControllers.chatCDBController);
chatRoutes.post("/fundos", chatControllers.chatFundsController);
chatRoutes.post("/acoes", chatControllers.chatStocksController);
chatRoutes.post("/fiis", chatControllers.chatRealEstateFundsController);
chatRoutes.post(
  "/criptomoedas",
  chatControllers.chatCryptocurrenciesController
);

export default chatRoutes;
