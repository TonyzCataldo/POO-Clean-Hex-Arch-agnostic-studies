import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { AddFightResultUseCase } from "../../../application/use-cases/add-fight-result-use-case.js";

export class UpdateRecordController implements Controller {
    constructor(private readonly useCase: AddFightResultUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const body = request.body as any;
            const params = request.params as any;
            
            const boxerId = params?.id;
            const { result } = body;

            if (!boxerId) {
                return { statusCode: 400, body: { error: "Missing boxer id" } };
            }

            if (!["victory", "loss", "draw"].includes(result)) {
                return { statusCode: 400, body: { error: "Result must be victory, loss or draw" } };
            }

            await this.useCase.execute({ id: boxerId, result });

            return {
                statusCode: 200,
                body: { message: `Boxer record updated with a ${result}!` }
            };
        } catch (error: any) {
            return {
                statusCode: 400,
                body: { error: error.message }
            };
        }
    }
}
