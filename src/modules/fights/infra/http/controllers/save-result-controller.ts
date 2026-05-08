import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { SaveResultUseCase } from "../../../application/use-cases/save-result-use-case.js";

export class SaveResultController implements Controller {
    constructor(private readonly useCase: SaveResultUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const body = request.body as any;
            const params = request.params as any;
            
            const fightId = params?.id;
            const { isDraw, rounds, winnerId } = body;

            if (!fightId) {
                return { statusCode: 400, body: { error: "Missing fight id" } };
            }

            await this.useCase.execute({ fightId, isDraw, rounds, winnerId });

            return {
                statusCode: 200,
                body: { message: "Fight result saved successfully and boxers records updated!" }
            };
        } catch (error: any) {
            return {
                statusCode: 400,
                body: { error: error.message }
            };
        }
    }
}
