import type { FightRepository } from "#/modules/fights/domain/repositories/fight-repository.js";

export class GetAllFightsUseCase {
    constructor(private readonly fightRepository: FightRepository) {}

    async execute() {
        const fights = await this.fightRepository.findAll();
        
        return fights.map(fight => ({
            id: fight.id.toString(),
            redCornerBoxerId: fight.redCornerBoxerId,
            blueCornerBoxerId: fight.blueCornerBoxerId,
            date: fight.date,
            weightClass: fight.weightClass,
            status: fight.status,
            winnerId: fight.winnerId,
            isDraw: fight.isDraw,
            rounds: fight.rounds
        }));
    }
}
