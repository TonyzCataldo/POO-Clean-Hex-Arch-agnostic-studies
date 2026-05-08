import type { BoxerRepository } from "#/modules/boxers/domain/repositories/boxer-repository.js";
import { Boxer } from "../../domain/entities/boxer.js";
import { Cartel } from "../../domain/value-objects/cartel.js";
import type { CreateBoxerDTO } from "../dtos/create-boxer-dto.js";

export class CreateBoxerUseCase {
    constructor(
        private readonly boxerRepository: BoxerRepository
    ) {}

    async execute(props: CreateBoxerDTO) {
        const cartel = new Cartel(props.victories || 0, props.draws || 0, props.losses || 0)
        const boxer = Boxer.create({...props, cartel})
        await this.boxerRepository.create(boxer)

        return {
            id: boxer.id.toString(),
            name: boxer.name,
            weight: boxer.weight,
            weightClass: boxer.weightClass,
            cartel: {
                victories: boxer.cartel.victories,
                losses: boxer.cartel.losses,
                draws: boxer.cartel.draws
            }
        }
     }
}