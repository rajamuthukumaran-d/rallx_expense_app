import { DateRange, TransactionRange } from '../../utils/commonTypes'
import { ExpenseType } from '../constants/enums'
import { Account } from '../entities/account'
import { Category } from '../entities/category'

export type ExpenseFilter = {
  name?: string
  type?: ExpenseType
  transaction?: TransactionRange
  date?: DateRange
  category_id?: string
  account_id?: string
  category?: Category
  Account?: Account
}

export type Transaction = {
  name: string
  type: ExpenseType
  category?: string | Category
  account: string | Account
  transaction: number
  date: Date
  description?: string
}
