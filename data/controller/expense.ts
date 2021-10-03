import {
  Connection,
  Repository,
  LessThanOrEqual,
  MoreThanOrEqual,
} from 'typeorm'
import { RepoData } from '..'
import { AuthObject } from '../../components/Authendication'
import { DateRange } from '../../utils/commonTypes'
import {
  genPromise,
  Options,
  insertTypeObject,
} from '../../utils/functionCreater'
import { ExpenseType } from '../constants/enums'
import { Account } from '../entities/account'
import { Category } from '../entities/category'
import { Expense } from '../entities/expense'
import { Transaction } from '../interface/expense'

export class ExpenseController {
  private repo: Repository<Expense>

  private conn: Connection

  private userInfo: AuthObject

  constructor(args: RepoData) {
    this.repo = args.conn.getRepository(Expense)
    this.conn = args.conn
    this.userInfo = args.authInfo
  }

  getExpense = (range: DateRange, type?: ExpenseType): Promise<Expense[]> => {
    return genPromise(() =>
      this.repo.find({
        where: {
          user_id: this.userInfo.uid,
          date:
            MoreThanOrEqual(range.startDate) && LessThanOrEqual(range.endDate),
          type,
        },
      }),
    )
  }

  addExpense = (data: Transaction, options: Options) => {
    return genPromise(async () => {
      const category = await insertTypeObject(
        data.category,
        this.conn,
        Category,
      )
      const account = await insertTypeObject(data.account, this.conn, Account)

      const expense = this.repo.create({
        ...(data as any),
        user_id: this.userInfo.uid,
        category,
        account,
      })

      return this.repo.save(expense)
    }, options)
  }

  updateExpense = () => (id: string, data: Transaction, options: Options) => {
    return genPromise(async () => {
      const category = await insertTypeObject(
        data.category,
        this.conn,
        Category,
      )
      const account = await insertTypeObject(data.account, this.conn, Account)

      const updates = {
        ...(data as any),
        category,
        account,
      }

      return this.repo.update({ id }, updates)
    }, options)
  }

  deleteExpense = (id: string, options: Options) => {
    return genPromise(async () => this.repo.delete({ id }), options)
  }
}
