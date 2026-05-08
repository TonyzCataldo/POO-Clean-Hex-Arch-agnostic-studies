import type { WeightClass } from "#/modules/fights/domain/entities/fight.js";

export interface BoxerInfo {
    id: string;
    weightClass: WeightClass;
}

export interface BoxerGateway {
    getBoxersInfo(boxersId: string[]): Promise<BoxerInfo[]>;
    updateRecord(boxerId: string, result: "victory" | "draw" | "loss"): Promise<void>;
}