import { test as base } from '@playwright/test';

import { LoginApiClient } from '../api/models/clients/LoginApiClient';
import { LoginResponseDTO } from '../api/models/LoginResponseDTO';

type LoginFixtures = {
    authToken: LoginResponseDTO;
};

export const test = base.extend<LoginFixtures>({

    authToken: async ({ request }, use) => {

        const loginApiClient = new LoginApiClient(request);

        const loginResponse = await loginApiClient.login({
            email: process.env.ADMIN_EMAIL!,
            password: process.env.ADMIN_PASSWORD!
        });

        await use(loginResponse);
    }

});

export { expect } from '@playwright/test';