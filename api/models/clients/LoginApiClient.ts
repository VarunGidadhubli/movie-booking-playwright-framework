import {APIRequestContext} from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { LoginRequestDTO } from '../LoginRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';

export class LoginApiClient{

    constructor(private readonly request : APIRequestContext){

    }

    async login(loginRequestDto : LoginRequestDTO){

       const response = await this.request.post(API_END_POINTS.AUTH.LOGIN,
            {
                data: loginRequestDto
            }
        );

       const responseBody = await response.json();

        return responseBody;
    }
}