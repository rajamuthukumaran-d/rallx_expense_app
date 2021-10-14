import { routes } from './config/routes'
import AddAccount from './screens/Account/AddAccount'
import AddExpense from './screens/Expense/AddExpense'
import { RouteEntry } from './utils/commonTypes'

export const modelRouteMap: RouteEntry[] = [
  {
    name: routes.account.add,
    component: AddAccount,
  },
  {
    name: routes.expense.add,
    component: AddExpense,
  },
]
