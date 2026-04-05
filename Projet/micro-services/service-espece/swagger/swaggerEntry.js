import especeRoute from '../api/route/especeRoute.mjs'
import zonegeoRoute from '../api/route/zonegeoRoute.mjs'
import statsRoute from '../api/route/statistiqueRoute.mjs'

export default function(app) {
    app.use('/listing', especeRoute)
    app.use('/zonegeo', zonegeoRoute)
    app.use('/statistique', statsRoute)
}