import { routes } from './config/routes'
import AddAccount from './screens/Account/AddAccount'
import { RouteEntry } from './utils/commonTypes'

export const modelRouteMap: RouteEntry[] = [
  {
    name: routes.account.add,
    component: AddAccount,
  },
]
