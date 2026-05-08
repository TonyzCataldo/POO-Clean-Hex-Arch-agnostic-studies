import { Entity } from "#/shared/entities/entity.js";
import type { UniqueEntityID } from "#/shared/entities/unique-entity-id.js";

export type WeightClass = "flyweight" | "bantamweight" | "featherweight" | "lightweight" | "welterweight" | "middleweight" | "super-middleweight" | "light-heavyweight" | "heavyweight";

export interface FightProps {
    redCornerBoxerId: string;
    blueCornerBoxerId: string;
    isDraw?: boolean | null;
    winnerId?: string | null;
    date: Date;
    rounds?: number;
    weightClass: WeightClass;
    status: "pending" | "completed";
}

export class Fight extends Entity<FightProps> {

    get redCornerBoxerId() {
        return this.props.redCornerBoxerId;
    }

    get blueCornerBoxerId() {
        return this.props.blueCornerBoxerId;
    }

    get isDraw() {
        return this.props.isDraw;
    }

    get winnerId() {
        return this.props.winnerId;
    }

    get date() {
        return this.props.date;
    }

    get rounds() {
        return this.props.rounds;
    }

    get weightClass() {
        return this.props.weightClass;
    }

    get status() {
        return this.props.status;
    }

    static create(props: FightProps, id?: UniqueEntityID) {
        const fight = new Fight(props, id);
        return fight;
    }

    public saveResult(isDraw: boolean, rounds: number, winnerId?: string) {
        if (this.props.status === "completed") {
            throw new Error("Fight already completed");
        }
        if (isDraw) {
            this.props.winnerId = null;
            this.props.isDraw = true;
            this.props.status = "completed";
            this.props.rounds = rounds;
        } else if (winnerId && (this.props.redCornerBoxerId === winnerId || this.props.blueCornerBoxerId === winnerId)) {
            this.props.winnerId = winnerId;
            this.props.isDraw = false;
            this.props.status = "completed";
            this.props.rounds = rounds;
        } else {
            throw new Error("Winner must be one of the boxers or the fight must be a draw");
        }
    }
}
