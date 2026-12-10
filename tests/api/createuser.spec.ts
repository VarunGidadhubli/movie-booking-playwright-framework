import { test, expect } from '@playwright/test';
import { CreateUserClient } from '../../api/models/clients/CreateUserClient';
import { UserRequestDTO } from '../../api/models/UserRequestDTO';
import { UserResponseDTO } from '../../api/models/UserResponseDTO';

test.describe.serial('Create User', () => {

    const uniqueId = Date.now();
    const name = `test_user_${uniqueId}`;
    const mail = `test_${uniqueId}@example.com`;

    test('create user', async ({ request }) => {

        const createUserClient = new CreateUserClient(request);

        const userRequest: UserRequestDTO = {
            username: name,
            email: mail,
            password: 'Test@123'
        };

        const response = await createUserClient.createUser(userRequest);

        expect(response.status(), 'User creation failed').toBe(201);

        const responseBody: UserResponseDTO = await response.json();

        expect(responseBody.id).toBeTruthy();
        expect(responseBody.username).toBe(userRequest.username);
        expect(responseBody.email).toBe(userRequest.email);

        console.log(responseBody);

    });

    test('duplicate name not allowed', async ({ request }) => {

        const createUserClient = new CreateUserClient(request);

        const userRequest: UserRequestDTO = {
            username: name,
            email: mail,
            password: 'Test@123'
        };

        const response = await createUserClient.createUser(userRequest);

        expect(response.status(), 'Duplicate email id should not be allowed').toBe(401);
    });

});