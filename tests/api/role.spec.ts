import { test, expect } from '../../fixtures/roleapi.fixture';

test('should retrieve all roles', async ({ roleApiClient }) => {

    const response = await roleApiClient.getAllRoles();

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);

});

test('get role by id', async ({ roleApiClient }) => {

    // First retrieve all roles
    const allRolesResponse = await roleApiClient.getAllRoles();
    expect(allRolesResponse.status()).toBe(200);

    const roles = await allRolesResponse.json();

    // Get the ID of the first role
    const roleId = roles[0].id;

    // Use that ID dynamically
    const response = await roleApiClient.getRoleById(roleId);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(responseBody);
});