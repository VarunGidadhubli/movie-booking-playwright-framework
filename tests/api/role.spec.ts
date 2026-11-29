import { test, expect } from '../../fixtures/roleapi.fixture';

test('should retrieve all roles', async ({ roleApiClient }) => {

    const response = await roleApiClient.getAllRoles();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

});