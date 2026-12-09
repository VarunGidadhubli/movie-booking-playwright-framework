import { test, expect } from '../../fixtures/roleapi.fixture';

test.describe.serial('Role API Tests', () => {

    let createdRoleId: number;
    const testRoleName = 'TEST_ROLE';

    test('get all roles', async ({ roleApiClient }) => {

        const response = await roleApiClient.getAllRoles();

        expect(response.status(), 'Failed to fetch all the roles').toBe(200);

        const responseBody = await response.json();

        console.log(responseBody);

    });

    test('get role by id', async ({ roleApiClient }) => {

        // First retrieve all roles
        const allRolesResponse = await roleApiClient.getAllRoles();
        expect(allRolesResponse.status()).toBe(200);

        const roles = await allRolesResponse.json();
        let randomRoleId;

        for (const role of roles) {

            randomRoleId = role.id;
            break;
        }
        const roleId = randomRoleId;

        // Use that ID dynamically
        const response = await roleApiClient.getRoleById(roleId);

        expect(response.status(), 'Expected GET role by ID API to return status 200').toBe(200);

        const responseBody = await response.json();

        console.log(responseBody);
    });

    test('create role', async ({ roleApiClient }) => {


        const roleRequest = {
            name: testRoleName
        };

        // Use that ID dynamically
        const response = await roleApiClient.createRole(roleRequest);

        expect(response.status(), 'Create role is not successful').toBe(201);

        const responseBody = await response.json();

        console.log(responseBody);

        createdRoleId = responseBody.id;
    });

    test('delete role by id', async ({ roleApiClient }) => {

        const response = await roleApiClient.deleteRoleById(createdRoleId);

        expect(response.status(), 'Failed to delete the role by id').toBe(204);

    });

    test('update role by id', async ({ roleApiClient }) => {

        const roleRequest = {
            name: 'UPDATED_ROLE'
        };

        // Use that ID dynamically
        const response = await roleApiClient.updateRole(roleRequest, 1);

        expect(response.status(), 'Update role is not successful').toBe(200);

        const responseBody = await response.json();
        console.log(responseBody);
    });
});