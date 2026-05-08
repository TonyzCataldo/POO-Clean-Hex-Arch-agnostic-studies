import type { CreateFightUseCase } from "#/modules/fights/application/use-cases/create-fight-use-case.js";
import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";

export class CreateFightController implements Controller {
    constructor(private readonly useCase: CreateFightUseCase) {}

    async handle(request: HttpRequest): Promise<HttpResponse> {
        try {
            const body = request.body as any;
            const { redCornerBoxerId, blueCornerBoxerId, date } = body;
            const fight = await this.useCase.execute({ redCornerBoxerId, blueCornerBoxerId, date });
            return {
                statusCode: 201,
                body: { 
                    message: "Fight created successfully!", 
                    data: {
                        id: fight.id.toString(),
                        redCornerBoxerId: fight.redCornerBoxerId,
                        blueCornerBoxerId: fight.blueCornerBoxerId,
                        date: fight.date,
                        status: fight.status,
                        weightClass: fight.weightClass
                    } 
                }
            };
        } catch (error: any) {
            return {
                statusCode: 400,
                body: { error: error.message }
            };
        }
    }
}
