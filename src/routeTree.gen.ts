import { Route as rootRoute } from './routes/__root'
import { Route as indexRoute } from './routes/index'

const indexRouteWithChildren = indexRoute

const routeTree = rootRoute.addChildren([indexRouteWithChildren])

export { routeTree }
