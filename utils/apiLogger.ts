
import { APIResponse } from '@playwright/test';

export class ApiLogger {

    private static sanitize(data: unknown): unknown {

        if (Array.isArray(data)) {
            return data.map(item => this.sanitize(item));
        }

        if (data !== null && typeof data === 'object') {
            return Object.fromEntries(
                Object.entries(data).map(([key, value]) => [
                    key,
                    /password|token|authorization|secret/i.test(key)
                        ? '[REDACTED]'
                        : this.sanitize(value)
                ])
            );
        }

        return data;
    }

    static logRequest(method: string, url: string, body?: unknown) {
        console.log('\n========== API REQUEST ==========');
        console.log('Method:', method);
        console.log('URL:', url);

        if (body !== undefined) {
            console.log('Request Body:', this.sanitize(body));
        }

        console.log('================================');
    }

    static async logResponse(response: APIResponse) {
        const responseText = await response.text();

        let responseBody: unknown = responseText;

        try {
            responseBody = this.sanitize(JSON.parse(responseText));
        } catch {
            // Keep non-JSON response bodies as text.
        }

        console.log('\n========== API RESPONSE ==========');
        console.log('URL:', response.url());
        console.log('Status:', response.status());
        console.log('Response Body:', responseBody);
        console.log('=================================');
    }
}