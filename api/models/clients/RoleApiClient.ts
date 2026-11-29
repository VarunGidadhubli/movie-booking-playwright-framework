import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { RoleRequestDTO } from '../RoleRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';

export class RoleApiClient {

    constructor(
        private readonly request: APIRequestContext,
        private readonly authToken: LoginResponseDTO
    ) {}

    async getAllRoles() {
        const response = await this.request.get(
            API_END_POINTS.ROLES.BASE,
            {
                headers: {
                    Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
                }
            }
        );

        return response;
    }

    async getRoleById(id: number) {
        const response = await this.request.get(
            API_END_POINTS.ROLES.BY_ID(id),
            {
                headers: {
                    Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
                }
            }
        );

        return response;
    }

    async deleteRoleById(id: number) {
        const response = await this.request.delete(
            API_END_POINTS.ROLES.BY_ID(id),
            {
                headers: {
                    Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
                }
            }
        );

        return response;
    }

    async createRole(roleRequestDto: RoleRequestDTO) {
        const response = await this.request.post(
            API_END_POINTS.ROLES.BASE,
            {
                data: roleRequestDto,
                headers: {
                    Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
                }
            }
        );

        return response;
    }

    async updateRole(roleRequestDto: RoleRequestDTO, id: number) {
        const response = await this.request.put(
            API_END_POINTS.ROLES.BY_ID(id),
            {
                data: roleRequestDto,
                headers: {
                    Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
                }
            }
        );

        return response;
    }
}