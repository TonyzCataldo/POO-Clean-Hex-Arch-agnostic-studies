import type { Controller, HttpRequest, HttpResponse } from "#/shared/infra/http/http.js";
import type { CreateBoxerUseCase } from "#/modules/boxers/application/use-cases/create-boxer-use-case.js";

export class CreateBoxerController implements Controller {
  constructor(private readonly useCase: CreateBoxerUseCase) {}

  async handle(request: HttpRequest): Promise<HttpResponse> {
    try {
      const body = request.body as any;
      const { name, weight, victories, losses, draws } = body;

      const result = await this.useCase.execute({ name, weight, victories, losses, draws });

      return {
        statusCode: 201,
        body: { message: "Boxer created successfully!", data: result }
      };
    } catch (error: any) {
      return {
        statusCode: 400,
        body: { error: error.message }
      };
    }
  }
}
