import { TheatreRequestDTO } from '../../api/models/TheatreRequestDTO';
import { TheatreResponseDTO } from '../../api/models/TheatreResponseDTO';
import { test, expect } from '../../fixtures/theatre.fixture';

test.describe.serial('Create Theatre Tests', () => {

    const testTheatreName = 'TEST_THEATRE';
    let theatreId: number;

    test('create theatre', async ({ theatreClient }) => {

        const theatreRequest: TheatreRequestDTO = {
            name: testTheatreName,
            address: 'testAddress',
            city: 'testCity',
            pincode: '12345'
        };
        const response = await theatreClient.createTheatre(theatreRequest);

        expect(response.status(), 'Creation of theatre failed').toBe(201);

        const responseBody: TheatreResponseDTO = await response.json();

        expect(responseBody.name).toBe(testTheatreName);
        expect(responseBody.id).toBeTruthy();
        expect(responseBody.status).toBeTruthy();

        theatreId = responseBody.id;
    });

    test('delete theatre by id', async ({ theatreClient }) => {

        const response = await theatreClient.deleteTheatreById(theatreId);
        expect(response.status(), 'Failed to delete the role by id').toBe(204);

    });
});