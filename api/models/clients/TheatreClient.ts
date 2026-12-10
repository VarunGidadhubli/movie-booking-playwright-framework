import { APIRequestContext } from '@playwright/test';
import { API_END_POINTS } from '../../../constants/api.constants';
import { TheatreRequestDTO } from '../TheatreRequestDTO';
import { LoginResponseDTO } from '../LoginResponseDTO';

export class TheatreClient {

    constructor(private readonly request: APIRequestContext,
        private readonly authToken: LoginResponseDTO
    ) { }

    async createTheatre(theatreRequestDTO: TheatreRequestDTO) {

        const response = await this.request.post(API_END_POINTS.THEATRES.BASE, {

            data: theatreRequestDTO,
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });
        return response;
    }

    async deleteTheatreById(id: number) {

        const response = await this.request.delete(API_END_POINTS.THEATRES.BY_ID(id), {
            headers: {
                Authorization: `${this.authToken.tokenType} ${this.authToken.accessToken}`
            }
        });
        return response;
    }
}