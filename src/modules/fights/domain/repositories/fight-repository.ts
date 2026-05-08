import type { Fight } from "#/modules/fights/domain/entities/fight.js";

export interface FightRepository {
    create(fight: Fight): Promise<void>;
    delete(id: string): Promise<void>;
    findAll(): Promise<Fight[]>;
    findById(id: string): Promise<Fight | null>;
    update(id: string, fight: Fight): Promise<void>;
}