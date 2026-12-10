import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { LoginRequestDTO } from '../LoginRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';
import { ApiLogger } from '../../../utils/apiLogger';

export class LoginApiClient {

    constructor(private readonly request: APIRequestContext) {

    }

    async login(loginRequestDto: LoginRequestDTO) {

        ApiLogger.logRequest('POST', API_END_POINTS.AUTH.LOGIN, loginRequestDto);
        const response = await this.request.post(API_END_POINTS.AUTH.LOGIN,
            {
                data: loginRequestDto
            }
        );

        await ApiLogger.logResponse(response);
        const responseBody = await response.json();

        return responseBody;
    }
}