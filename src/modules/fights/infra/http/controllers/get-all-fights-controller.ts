import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { GetAllFightsUseCase } from "../../../application/use-cases/get-all-fights-use-case.js";

export class GetAllFightsController implements Controller {
    constructor(private readonly useCase: GetAllFightsUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const fights = await this.useCase.execute();

            return {
                statusCode: 200,
                body: fights
            };
        } catch (error: any) {
            return {
                statusCode: 500,
                body: { error: error.message }
            };
        }
    }
}
