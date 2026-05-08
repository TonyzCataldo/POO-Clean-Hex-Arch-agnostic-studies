import express from "express";
import { InMemoryFightRepository } from "./repositories/in-memory-fight-repository.js";
import { BoxerGatewayFetch } from "./http/ports/boxer-gateway-fetch.js";
import { CreateFightUseCase } from "../application/use-cases/create-fight-use-case.js";
import { CreateFightController } from "./http/controllers/create-fight-controller.js";
import { SaveResultUseCase } from "../application/use-cases/save-result-use-case.js";
import { SaveResultController } from "./http/controllers/save-result-controller.js";
import { GetAllFightsUseCase } from "../application/use-cases/get-all-fights-use-case.js";
import { GetAllFightsController } from "./http/controllers/get-all-fights-controller.js";
import { expressRouteAdapter } from "#/shared/infra/http/express-route-adapter.js";

const app = express();
app.use(express.json());

// ==========================================
// A INJEÇÃO DE DEPENDÊNCIAS (COMPOSITION ROOT)
// ==========================================

// 1. Adapters de Infra
const fightRepository = new InMemoryFightRepository();
const boxerGateway = new BoxerGatewayFetch();

// 2. Use Cases
const createFightUseCase = new CreateFightUseCase(fightRepository, boxerGateway);
const saveResultUseCase = new SaveResultUseCase(fightRepository, boxerGateway);
const getAllFightsUseCase = new GetAllFightsUseCase(fightRepository);

// 3. Controllers
const createFightController = new CreateFightController(createFightUseCase);
const saveResultController = new SaveResultController(saveResultUseCase);
const getAllFightsController = new GetAllFightsController(getAllFightsUseCase);

// ==========================================
// ROTAS HTTP
// ==========================================
app.post("/fights", expressRouteAdapter(createFightController));
app.get("/fights/all", expressRouteAdapter(getAllFightsController));
app.patch("/fights/:id/result", expressRouteAdapter(saveResultController));

const PORT = 3002;
app.listen(PORT, () => {
    console.log(`⚔️  Fight Service is running on http://localhost:${PORT}`);
});
