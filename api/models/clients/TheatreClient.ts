import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { TheatreRequestDTO } from '../TheatreRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';
import { ApiLogger } from '../../../utils/apiLogger';

export class TheatreClient {

    constructor(
        private readonly request: APIRequestContext,
        private readonly authToken: LoginResponseDTO
    ) { }

    async createTheatre(theatreRequestDTO: TheatreRequestDTO) {

        const url = API_END_POINTS.THEATRES.BASE;

        ApiLogger.logRequest('POST', url, theatreRequestDTO);

        const response = await this.request.post(url, {
            data: theatreRequestDTO,
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);

        return response;
    }

    async deleteTheatreById(id: number) {

        const url = API_END_POINTS.THEATRES.BY_ID(id);

        ApiLogger.logRequest('DELETE', url);

        const response = await this.request.delete(url, {
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });

        await ApiLogger.logResponse(response);

        return response;
    }
}