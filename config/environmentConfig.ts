export const environments = {

    local:{
        baseUrl : 'http://localhost:8080',
    },

    qa:{

        baseUrl : 'https://qa.example.com',
    },
};

export const currentEnvironment = 
    process.env.TEST_ENV || 'local';

if(!(currentEnvironment in environments)){
    throw new Error(`Invalid environment: ${currentEnvironment}`);  
}

export const environmentConfig = 
        environments[currentEnvironment as keyof typeof environments];