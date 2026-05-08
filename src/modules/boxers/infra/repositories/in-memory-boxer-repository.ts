import type { Boxer } from "#/modules/boxers/domain/entities/boxer.js";
import type { BoxerRepository } from "#/modules/boxers/domain/repositories/boxer-repository.js";

export class InMemoryBoxerRepository implements BoxerRepository {
    
    private boxers: Boxer[] = [];

    async create(boxer: Boxer): Promise<void> {
        this.boxers.push(boxer);
    }
    async delete(id: string): Promise<void> {
         this.boxers = this.boxers.filter(b => b.id.toString() !== id);
    }
    async findAll(): Promise<Boxer[]> {
        return this.boxers;
    }
    async findById(id: string): Promise<Boxer | null> {
        const boxer = this.boxers.find(b => b.id.toString() === id);
        return boxer || null;
    }
    async findByIds(ids: string[]): Promise<Boxer[]> {
        const boxers = this.boxers.filter(boxer => ids.includes(boxer.id.toString()));
        return boxers;
    }
    async update(id: string, boxer: Boxer): Promise<void> {
        const index = this.boxers.findIndex(b => b.id.toString() === id);
        if (index !== -1) {
            this.boxers[index] = boxer;
        }
    }
}