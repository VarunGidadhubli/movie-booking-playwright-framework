import { test as base } from './login.fixture';

import { TheatreClient } from '../api/models/clients/TheatreClient';

type TheatreClientFixture = {
    theatreClient: TheatreClient;
};

export const test = base.extend<TheatreClientFixture>({

    theatreClient: async ({ request, authToken }, use) => {

        const theatreClient = new TheatreClient(request, authToken);

        await use(theatreClient);
    }

});

export { expect } from '@playwright/test';