import type { FightRepository } from "#/modules/fights/domain/repositories/fight-repository.js";
import type { Fight } from "#/modules/fights/domain/entities/fight.js";

export class InMemoryFightRepository implements FightRepository {
    private fights: Fight[] = [];

    async create(fight: Fight): Promise<void> {
        this.fights.push(fight);
    }
    async delete(id: string): Promise<void> {
        this.fights = this.fights.filter(fight => fight.id.toString() !== id);
    }
    async findAll(): Promise<Fight[]> {
        return this.fights;
    }
    async findById(id: string): Promise<Fight | null> {
        const fight = this.fights.find(fight => fight.id.toString() === id);
        return fight || null;
    }
    async update(id: string, fight: Fight): Promise<void> {
        const index = this.fights.findIndex(fight => fight.id.toString() === id);
        if (index !== -1) {
            this.fights[index] = fight;
        }
    }
}