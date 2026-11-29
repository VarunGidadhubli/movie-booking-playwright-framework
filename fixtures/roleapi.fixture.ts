import { test as base } from './login.fixture';

import { RoleApiClient } from '../api/models/clients/RoleApiClient';

type RoleApiFixture = {
    roleApiClient: RoleApiClient;
};

export const test = base.extend<RoleApiFixture>({

    roleApiClient: async ({ request, authToken }, use) => {

        const roleApiClient = new RoleApiClient(request, authToken);

        await use(roleApiClient);
    }

});

export { expect } from '@playwright/test';