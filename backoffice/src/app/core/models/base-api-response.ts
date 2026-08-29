export interface APIResponse<T> {
    statusCode: number;
    path: string;
    hasError: boolean;
    message: string;
    data: T;
}