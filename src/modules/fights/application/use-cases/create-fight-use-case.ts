import type { FightRepository } from "#/modules/fights/domain/repositories/fight-repository.js";
import type { BoxerGateway } from "#/modules/fights/application/ports/boxer-gateway.js";
import type { CreateFightDTO } from "../dtos/create-fight-dto.js";
import { Fight } from "../../domain/entities/fight.js";

export class CreateFightUseCase {
    constructor(
        private readonly fightRepository: FightRepository,
        private readonly boxerGateway: BoxerGateway
    ) {}

    async execute(props: CreateFightDTO) {
        const boxers = await this.boxerGateway.getBoxersInfo([props.redCornerBoxerId, props.blueCornerBoxerId]);
        if (!boxers[0] || !boxers[1] ) {
            throw new Error("Boxers not found");
        }

        if (boxers[0].id === boxers[1].id) {
            throw new Error("Boxers must be different");
        }

        if (boxers[0].weightClass !== boxers[1].weightClass) {
            throw new Error("Boxers must have the same weight class");
        }
        
        const fight = Fight.create({
            redCornerBoxerId: props.redCornerBoxerId,
            blueCornerBoxerId: props.blueCornerBoxerId,
            date: props.date,
            weightClass: boxers[0].weightClass,
            status: "pending"
        });

        await this.fightRepository.create(fight);

        return fight;
    }
    
}