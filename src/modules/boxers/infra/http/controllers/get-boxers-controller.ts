import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { GetBoxersUseCase } from "../../../application/use-cases/get-boxers-use-case.js";

export class GetBoxersController implements Controller {
    constructor(private readonly useCase: GetBoxersUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const query = request.query as any;
            const idsParam = query?.ids;

            if (!idsParam) {
                return {
                    statusCode: 400,
                    body: { error: "Missing 'ids' query parameter" }
                };
            }

            // Transforma a string "id1,id2" de volta para um array ["id1", "id2"]
            const ids = idsParam.split(',');
            const boxers = await this.useCase.execute({ ids });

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
