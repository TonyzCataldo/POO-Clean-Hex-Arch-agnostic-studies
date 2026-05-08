import type { Boxer } from "#/modules/boxers/domain/entities/boxer.js";


export interface BoxerRepository {
  create(boxer: Boxer): Promise<void>;
  delete(id: string): Promise<void>;
  findAll(): Promise<Boxer[]>;
  findById(id: string): Promise<Boxer | null>;
  findByIds(ids: string[]): Promise<Boxer[]>;
  update(id: string, boxer: Boxer): Promise<void>;
}