import { AccountTypes } from '../constants/accountType'

export type AccountData = {
  name: string
  account_type: AccountTypes
  balance?: number
  min_balance?: number
  exp_date?: Date
  due_date?: Date
  description?: string
}
