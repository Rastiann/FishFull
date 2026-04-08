import swaggerAutogen from 'swagger-autogen';
import dotenv from 'dotenv'
dotenv.config()

const serverPort = process.env.PORT || 8080
const IP = process.env.IP || '127.0.0.1'

const outputFile = './swagger.json';
const endpointsFiles = [
    './swaggerEntry.js',
]

const config = {
    info: {
        title: 'Espece API Documentation',
        description: '',
    },
    tags: [],
    host: IP + ':' + serverPort,
    schemes: ['http', 'https'],
    openapi: '3.0.0',
};

swaggerAutogen(outputFile, endpointsFiles, config);
