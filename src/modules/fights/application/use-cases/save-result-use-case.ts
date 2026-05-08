import type { FightRepository } from "#/modules/fights/domain/repositories/fight-repository.js";
import type { BoxerGateway } from "#/modules/fights/application/ports/boxer-gateway.js";
import type { SaveResultDTO } from "../dtos/save-result-dto.js";

export class SaveResultUseCase {
 constructor(
    private readonly fightRepository: FightRepository,
    private readonly boxerGateway: BoxerGateway
 ) {}   

 async execute(props: SaveResultDTO) {
    const fight = await this.fightRepository.findById(props.fightId);
    if (!fight) {
        throw new Error("Fight not found");
    }
    
    // Atualiza o estado da entidade Fight
    fight.saveResult(props.isDraw, props.rounds, props.winnerId);
    
    // Persiste a luta
    await this.fightRepository.update(props.fightId, fight);

    // Orquestração Inter-Serviços: Atualiza o Cartel dos Boxers via Gateway
    if (props.isDraw) {
        await this.boxerGateway.updateRecord(fight.redCornerBoxerId, "draw");
        await this.boxerGateway.updateRecord(fight.blueCornerBoxerId, "draw");
    } else if (props.winnerId) {
        const loserId = fight.redCornerBoxerId === props.winnerId 
            ? fight.blueCornerBoxerId 
            : fight.redCornerBoxerId;
            
        await this.boxerGateway.updateRecord(props.winnerId, "victory");
        await this.boxerGateway.updateRecord(loserId, "loss");
    }
 } 
}