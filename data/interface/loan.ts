import { LoanTypes } from '../constants/loan'
import { Account } from '../entities/account'
import { Category } from '../entities/category'

export type LoanData = {
  name: string
  type: LoanTypes
  category?: string | Category
  account?: string | Account
  balance?: number
  total_amount: number
  payment?: number
  exp_date?: Date
  due_date?: Date
  interest?: number
  fees?: number
  default_reward_point?: number
  round_off_reward?: boolean
  is_reloadable?: boolean
  is_autopay?: boolean
  description?: string
}

export type LoanFilter = {
  name: string
  type: LoanTypes
  is_reloadable?: boolean
}
