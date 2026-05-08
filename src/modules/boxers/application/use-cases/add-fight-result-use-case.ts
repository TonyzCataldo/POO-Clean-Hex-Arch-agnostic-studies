import type { BoxerRepository } from "../../domain/repositories/boxer-repository.js";
import type { AddFightResultDTO } from "../dtos/add-fight-result-dto.js";

export class AddFightResultUseCase {
    constructor(
        private readonly boxerRepository: BoxerRepository
    ) {}

    async execute(props: AddFightResultDTO) {
        const boxer = await this.boxerRepository.findById(props.id)
        if (!boxer) {
            throw new Error("Boxer not found")
        }

        switch(props.result) {
            case "victory":
                boxer.recordVictory()
                break
            case "draw":
                boxer.recordDraw()
                break
            case "loss":
                boxer.recordLoss()
                break
        }

        await this.boxerRepository.update(props.id, boxer)
    }
}