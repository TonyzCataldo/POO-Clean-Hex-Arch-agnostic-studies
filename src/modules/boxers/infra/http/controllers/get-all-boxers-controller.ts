import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { GetAllBoxersUseCase } from "../../../application/use-cases/get-all-boxers-use-case.js";

export class GetAllBoxersController implements Controller {
    constructor(private readonly useCase: GetAllBoxersUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const boxers = await this.useCase.execute();

            return {
                statusCode: 200,
                body: boxers
            };
        } catch (error: any) {
            return {
                statusCode: 500,
                body: { error: error.message }
            };
        }
    }
}
