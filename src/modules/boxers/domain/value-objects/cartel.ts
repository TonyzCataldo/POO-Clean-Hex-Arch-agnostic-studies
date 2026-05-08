export class Cartel {
  constructor(
    public readonly victories: number,
    public readonly draws: number,
    public readonly losses: number
  ) {
    if (victories < 0 || draws < 0 || losses < 0) {
      throw new Error("Cartel numbers cannot be negative");
    }
  }

  public addVictory(): Cartel {
    return new Cartel(this.victories + 1, this.draws, this.losses);
  }

  public addDraw(): Cartel {
    return new Cartel(this.victories, this.draws + 1, this.losses);
  }

  public addLoss(): Cartel {
    return new Cartel(this.victories, this.draws, this.losses + 1);
  }
}