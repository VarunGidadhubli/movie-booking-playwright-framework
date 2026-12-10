import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { RoleRequestDTO } from '../RoleRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';
import { ApiLogger } from '../../../utils/apiLogger';

export class RoleApiClient {

    constructor(
        private readonly request: APIRequestContext,
        private readonly authToken: LoginResponseDTO
    ) { }

    async getAllRoles() {
        const url = API_END_POINTS.ROLES.BASE;

        ApiLogger.logRequest('GET', url);

        const response = await this.request.get(url, {
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);
        return response;
    }

    async getRoleById(id: number) {
        const url = API_END_POINTS.ROLES.BY_ID(id);

        ApiLogger.logRequest('GET', url);

        const response = await this.request.get(url, {
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);
        return response;
    }

    async deleteRoleById(id: number) {
        const url = API_END_POINTS.ROLES.BY_ID(id);

        ApiLogger.logRequest('DELETE', url);

        const response = await this.request.delete(url, {
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);
        return response;
    }

    async createRole(roleRequestDto: RoleRequestDTO) {
        const url = API_END_POINTS.ROLES.BASE;

        ApiLogger.logRequest('POST', url, roleRequestDto);

        const response = await this.request.post(url, {
            data: roleRequestDto,
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);
        return response;
    }

    async updateRole(roleRequestDto: RoleRequestDTO, id: number) {
        const url = API_END_POINTS.ROLES.BY_ID(id);

        ApiLogger.logRequest('PUT', url, roleRequestDto);

        const response = await this.request.put(url, {
            data: roleRequestDto,
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);
        return response;
    }
}