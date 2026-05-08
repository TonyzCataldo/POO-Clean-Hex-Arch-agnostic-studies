export interface HttpRequest {
    body: unknown;
    query: unknown;
    params: unknown;
    headers: unknown;
}

export interface HttpResponse {
    statusCode: number;
    body: unknown;
}

export interface Controller {
    handle(request: HttpRequest): Promise<HttpResponse>;
}