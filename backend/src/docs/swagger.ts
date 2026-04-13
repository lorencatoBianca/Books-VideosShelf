import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Book and Video Shelf API',
            version: '0.0.1',
            description: 'API Documentation',
        },
        servers: [
            {
                url: process.env.API_URL || 'http://localhost:3001',
                description: 'Local server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [{ bearerAuth: [] }],
    },
    apis: ['./src/docs/**/*.yaml'],
};

export const swaggerSpec = swaggerJsdoc(options);