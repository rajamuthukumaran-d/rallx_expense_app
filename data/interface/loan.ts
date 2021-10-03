import { Account } from '../entities/account'
import { Category } from '../entities/category'

export type LoanData = {
  name: string
  category?: string | Category
  account?: string | Account
  balance?: number
  total_amount: number
  payment?: number
  exp_date?: Date
  due_date?: Date
  interest?: number
  fees?: number
  description?: string
}
