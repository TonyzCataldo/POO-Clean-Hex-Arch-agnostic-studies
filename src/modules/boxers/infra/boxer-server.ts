import express from "express";
import { InMemoryBoxerRepository } from "./repositories/in-memory-boxer-repository.js";
import { CreateBoxerUseCase } from "../application/use-cases/create-boxer-use-case.js";
import { CreateBoxerController } from "./http/controllers/create-boxer-controller.js";
import { GetBoxersUseCase } from "../application/use-cases/get-boxers-use-case.js";
import { GetBoxersController } from "./http/controllers/get-boxers-controller.js";
import { GetAllBoxersUseCase } from "../application/use-cases/get-all-boxers-use-case.js";
import { GetAllBoxersController } from "./http/controllers/get-all-boxers-controller.js";
import { AddFightResultUseCase } from "../application/use-cases/add-fight-result-use-case.js";
import { UpdateRecordController } from "./http/controllers/update-record-controller.js";
import { expressRouteAdapter } from "#/shared/infra/http/express-route-adapter.js";

const app = express();
app.use(express.json());

// ==========================================
// A INJEÇÃO DE DEPENDÊNCIAS (COMPOSITION ROOT)
// ==========================================

// 1. Singleton Database
const repository = new InMemoryBoxerRepository();

// 2. Use Cases
const createBoxerUseCase = new CreateBoxerUseCase(repository);
const getBoxersUseCase = new GetBoxersUseCase(repository);
const getAllBoxersUseCase = new GetAllBoxersUseCase(repository);
const addFightResultUseCase = new AddFightResultUseCase(repository);

// 3. Controllers
const createBoxerController = new CreateBoxerController(createBoxerUseCase);
const getBoxersController = new GetBoxersController(getBoxersUseCase);
const getAllBoxersController = new GetAllBoxersController(getAllBoxersUseCase);
const updateRecordController = new UpdateRecordController(addFightResultUseCase);

// ==========================================
// ROTAS HTTP
// ==========================================
app.post("/boxers", expressRouteAdapter(createBoxerController));
app.get("/boxers", expressRouteAdapter(getBoxersController));
app.get("/boxers/all", expressRouteAdapter(getAllBoxersController));
app.patch("/boxers/:id", expressRouteAdapter(updateRecordController));

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🥊 Boxer Service is running on http://localhost:${PORT}`);
});
