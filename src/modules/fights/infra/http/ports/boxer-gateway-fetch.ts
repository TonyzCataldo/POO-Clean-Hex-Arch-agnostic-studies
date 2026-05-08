import type { BoxerGateway, BoxerInfo } from "#/modules/fights/application/ports/boxer-gateway.js";

export class BoxerGatewayFetch implements BoxerGateway {
  async getBoxersInfo(boxersId: string[]): Promise<BoxerInfo[]> {
    const idsString = boxersId.join(','); 
    const response = await fetch(`http://localhost:3001/boxers?ids=${idsString}`);
    
    if (!response.ok) {
        throw new Error("Failed to fetch boxers info");
    }

    const data = await response.json();
    return data;
  }

  async updateRecord(boxerId: string, result: "victory" | "draw" | "loss"): Promise<void> {
    const response = await fetch(`http://localhost:3001/boxers/${boxerId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ result })
    });

    if (!response.ok) {
      throw new Error(`Failed to update boxer record for id ${boxerId}`);
    }
  }
} 