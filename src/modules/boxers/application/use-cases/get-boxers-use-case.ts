import type { BoxerRepository } from "#/modules/boxers/domain/repositories/boxer-repository.js";
import type { GetBoxersDTO } from "#/modules/boxers/application/dtos/get-boxers-dto.js";

export class GetBoxersUseCase {
    constructor(private readonly boxerRepository: BoxerRepository) {}

    async execute(props: GetBoxersDTO) {
        const boxers = await this.boxerRepository.findByIds(props.ids);
        if (boxers.length !== props.ids.length) {
            throw new Error("One or more boxers not found");
        }

        return boxers.map(boxer => ({
            id: boxer.id.toString(),
            weightClass: boxer.weightClass
        }));
    }
}
