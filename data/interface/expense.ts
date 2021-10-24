import moment from 'moment'
import { DateRange, TransactionRange } from '../../utils/commonTypes'
import { ExpenseType } from '../constants/expense'
import { Account } from '../entities/account'
import { Category } from '../entities/category'

export type ExpenseFilter = {
  name?: string
  type?: ExpenseType
  transaction?: TransactionRange
  date?: DateRange
  category?: Category
  account?: Account
  period?: moment.unitOfTime.StartOf
}

export type TransferTo = {
  accound: string | Account
  amount: number
}

export type Transaction = {
  name: string
  type: ExpenseType
  category?: string | Category
  account: string | Account
  transaction: number
  date: Date
  description?: string
  transferTo?: string | Account
  cashback?: TransferTo[]
  additionalAccounts?: TransferTo[]
}

export type BalancePeriod = {
  period?: moment.unitOfTime.StartOf
  date?: DateRange
  includeAllBal?: boolean
}

export type TransactionBalance = {
  income: number
  expense: number
  transfer: number
}
