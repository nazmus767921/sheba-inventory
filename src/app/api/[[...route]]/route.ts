import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { handle } from 'hono/vercel'
import { medicines, purchases, stocks } from '@/app/api/routes'

const app = new Hono().basePath('/api')

/* ------------------------------- Middlewares ------------------------------ */
app.use('/*', cors()) // Apply CORS globally

/* -------------------------------------------------------------------------- */
/*                                   ROUTES                                   */
/* -------------------------------------------------------------------------- */

app.route('/medicines', medicines)
app.route('/purchases', purchases)
app.route('/stock-bottles', stocks)

export const GET = handle(app)
export const POST = handle(app)
