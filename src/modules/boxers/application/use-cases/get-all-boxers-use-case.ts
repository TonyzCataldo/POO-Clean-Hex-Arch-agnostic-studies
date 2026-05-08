import type { BoxerRepository } from "#/modules/boxers/domain/repositories/boxer-repository.js";

export class GetAllBoxersUseCase {
    constructor(private readonly boxerRepository: BoxerRepository) {}

    async execute() {
        const boxers = await this.boxerRepository.findAll();
        
        return boxers.map(boxer => ({
            id: boxer.id.toString(),
            name: boxer.name,
            weight: boxer.weight,
            weightClass: boxer.weightClass,
            cartel: {
                victories: boxer.cartel.victories,
                losses: boxer.cartel.losses,
                draws: boxer.cartel.draws
            }
        }));
    }
}
