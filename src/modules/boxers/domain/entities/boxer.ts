import { Entity } from "#/shared/entities/entity.js";
import { UniqueEntityID } from "#/shared/entities/unique-entity-id.js";
import type { Cartel } from "#/modules/boxers/domain/value-objects/cartel.js";

export interface BoxerProps {
  name: string;
  weight: number;
  cartel: Cartel;
}

export class Boxer extends Entity<BoxerProps> {
  

  get name() {
    return this.props.name;
  }

  get weight() {
    return this.props.weight;
  }


  get weightClass() {
    if (this.weight <= 50.8) {
      return "flyweight";
    } else if (this.weight <= 53.5) {
      return "bantamweight";
    } else if (this.weight <= 57.2) {
      return "featherweight";
    } else if (this.weight <= 61.2) {
      return "lightweight";
    } else if (this.weight <= 66.7) {
      return "welterweight";
    } else if (this.weight <= 72.6) {
      return "middleweight";
    } else if (this.weight <= 79.4) {
      return "super-middleweight";
    } else if (this.weight <= 86.2) {
      return "light-heavyweight";
    } else {
      return "heavyweight";
    }
  }

  get cartel() {
    return this.props.cartel;
  }

  set weight(weight: number) {
    if (weight < 49) {
      throw new Error("Weight must be greater than 49");
    }
    this.props.weight = weight;
  }

  public recordVictory() {
    this.props.cartel = this.props.cartel.addVictory();
  }

  public recordDraw() {
    this.props.cartel = this.props.cartel.addDraw();
  }

  public recordLoss() {
    this.props.cartel = this.props.cartel.addLoss();
  }

  static create(props: BoxerProps, id?: UniqueEntityID) {
    const boxer = new Boxer(props, id);
    return boxer;
  }
}