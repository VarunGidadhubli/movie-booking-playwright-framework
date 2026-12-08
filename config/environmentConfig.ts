import dotenv from 'dotenv';

dotenv.config();

const environments = {
    local: {
        baseUrl: 'http://localhost:8080',
    },

    qa: {
        baseUrl: 'https://qa.example.com',
    },
} as const;

export type Environment = keyof typeof environments;

export const currentEnvironment =
    process.env.TEST_ENV || 'local';

if (!Object.hasOwn(environments, currentEnvironment)) {
    throw new Error(`Invalid environment: ${currentEnvironment}`);
}

export const environmentConfig =
    environments[currentEnvironment as Environment];