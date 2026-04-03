// generate-global-swagger.mjs
import fs from 'fs/promises';
import path from 'path';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const APIPATH = process.env.API_PATH || '/api/v0';
const proxySwaggerFile = path.resolve('./swagger.json');
const outputFile = path.resolve('./swagger-global.json');

const prefixPaths = (paths, prefix) => {
    const newPaths = {};
    for (const key in paths) {
        const k = key.startsWith('/') ? key : '/' + key;
        newPaths[prefix + k] = paths[key];
    }
    return newPaths;
};

async function generateGlobalSwagger() {
    try {
        // 1️⃣ Proxy Swagger
        const proxySwaggerRaw = JSON.parse(await fs.readFile(proxySwaggerFile, 'utf-8'));
        const proxySwagger = {
            ...proxySwaggerRaw,
            paths: prefixPaths(proxySwaggerRaw.paths, APIPATH)
        };

        const axiosInstance = axios.create({ proxy: false });

        // 2️⃣ Récupère les Swagger des microservices
        const [especeSwagger, signalementSwagger] = await Promise.all([
            axiosInstance.get(process.env.ESPECE_URL + '/doc-json').then(r => r.data),
            axiosInstance.get(process.env.SIGNALEMENT_URL + '/doc-json').then(r => r.data)
        ]);

        // 3️⃣ Fusion
        const merged = {
            openapi: '3.0.0',
            info: {
                title: 'Swagger global (proxy + microservices)',
                version: '1.0.0',
                description: 'Swagger fusionné du proxy et des microservices.'
            },
            servers: [{ url: APIPATH }],
            paths: {
                ...proxySwagger.paths,
                ...especeSwagger.paths,
                ...signalementSwagger.paths
            },
            components: {
                ...proxySwagger.components,
                ...especeSwagger.components,
                ...signalementSwagger.components
            }
        };

        await fs.writeFile(outputFile, JSON.stringify(merged, null, 2));
        console.log('Swagger global généré dans', outputFile);
    } catch (err) {
        console.error('Erreur lors de la génération du Swagger global:', err);
    }
}

generateGlobalSwagger();