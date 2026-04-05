// generate-global-swagger.mjs
import fs from 'fs/promises'
import dotenv from 'dotenv'

dotenv.config()

const APIPATH = process.env.API_PATH || '/fishfull'
const outputFile = './swagger/global/swagger.json'

// Ajoute un prefix proprement
const prefixPaths = (paths, prefix) => {
    const newPaths = {}

    for (const key in paths) {
        const cleanKey = key.startsWith('/') ? key : '/' + key
        const newKey = `${prefix}${cleanKey}`
        newPaths[newKey] = paths[key]
    }

    return newPaths
}

// Imports Swagger
import especeSwagger from '../../../micro-services/service-espece/swagger/swagger.json' with { type: 'json' }
import signalementSwagger from '../../../micro-services/service-signalement/swagger/swagger.json' with { type: 'json' }

async function generateGlobalSwagger() {
    try {
        const mergedPaths = {}

        // Microservice espece exposé par le proxy sous /fishfull
        Object.assign(
            mergedPaths,
            prefixPaths(especeSwagger.paths || {}, APIPATH)
        )

        // Microservice signalement exposé par le proxy sous /fishfull/signalement
        Object.assign(
            mergedPaths,
            prefixPaths(signalementSwagger.paths || {}, `${APIPATH}/signalement`)
        )

    const merged = {
        openapi: '3.0.0',
        info: {
            title: 'Swagger global (proxy + microservices)',
            description: 'Swagger fusionné montrant toutes les routes disponibles depuis le proxy'
        },

        // 🔥 ULTRA IMPORTANT
        servers: [{ url: '/' }],

        paths: mergedPaths,

        components: {
            ...especeSwagger.components,
            ...signalementSwagger.components
        }
    }

        await fs.writeFile(outputFile, JSON.stringify(merged, null, 2))

    } catch (err) {
        console.error('Erreur lors de la génération du Swagger global:', err)
    }
}

generateGlobalSwagger()