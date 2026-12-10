import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { UserRequestDTO } from '../UserRequestDTO';
import { UserResponseDTO } from '../UserResponseDTO';
import { ApiLogger } from '../../../utils/apiLogger';

export class CreateUserClient {

    constructor(private readonly request: APIRequestContext) {

    }

    async createUser(userRequestDTO: UserRequestDTO) {

        ApiLogger.logRequest('POST', API_END_POINTS.CREATEUSER.BASE, userRequestDTO);

        return await this.request.post(API_END_POINTS.CREATEUSER.BASE, {
            data: userRequestDTO
        });
    }
}