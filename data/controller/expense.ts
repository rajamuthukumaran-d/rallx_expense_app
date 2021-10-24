import { isEmpty } from 'lodash'
import moment from 'moment'
import { Connection, Repository, Between } from 'typeorm'
import { RepoData } from '..'
import { AuthObject } from '../../components/Authendication'
import { calcTransaction, logError } from '../../utils/commonFunctions'
import {
  genPromise,
  Options,
  insertTypeObject,
} from '../../utils/functionCreater'
import { ExpenseType } from '../constants/expense'
import { Account } from '../entities/account'
import { Category } from '../entities/category'
import { Expense } from '../entities/expense'
import {
  BalancePeriod,
  ExpenseFilter,
  Transaction,
  TransactionBalance,
} from '../interface/expense'

export class ExpenseController {
  private repo: Repository<Expense>

  private conn: Connection

  private userInfo: AuthObject

  constructor(args: RepoData) {
    this.repo = args.conn.getRepository(Expense)
    this.conn = args.conn
    this.userInfo = args.authInfo
  }

  getExpense = async (
    options?: Options & { filter?: ExpenseFilter },
  ): Promise<Expense[]> => {
    const { date, account, category, transaction, period, ...otherFilters } =
      options?.filter || {}

    let repoFilter: any = {}

    // Date
    const range = {
      startDate:
        date?.startDate ||
        moment()
          .startOf(period || 'month')
          .toISOString(),
      endDate:
        date?.endDate ||
        moment()
          .endOf(period || 'month')
          .toISOString(),
    }
    repoFilter = {
      ...repoFilter,
      date: Between(range.startDate, range.endDate),
    }

    // Transaction
    if (!isEmpty(transaction)) {
      repoFilter = {
        ...repoFilter,
        transaction: Between(transaction.min, transaction.max),
      }
    }

    // Account
    if (account) {
      const accountFilter = await insertTypeObject(account, this.conn, Account)
      repoFilter = {
        ...repoFilter,
        account: accountFilter,
      }
    }

    // Category
    if (category) {
      const categoryFilter = await insertTypeObject(
        category,
        this.conn,
        Category,
      )
      repoFilter = {
        ...repoFilter,
        category: categoryFilter,
      }
    }

    return genPromise(() =>
      this.repo.find({
        where: {
          user_id: this.userInfo.uid,
          ...repoFilter,
          ...(otherFilters || {}),
        },
      }),
    )
  }

  getBalance = async (filter?: BalancePeriod): Promise<TransactionBalance> => {
    const { date, includeAllBal, period } = filter || {}

    try {
      // Date
      const range = {
        startDate: moment(date?.startDate)
          .startOf(period || 'month')
          .format('YYYY-MM-DD HH:MM:SS.SSS'),

        endDate: moment(date?.endDate || date?.startDate)
          .endOf(period || 'month')
          .format('YYYY-MM-DD HH:MM:SS.SSS'),
      }

      const res = await (includeAllBal
        ? this.repo
            .createQueryBuilder('exp')
            .select('exp.type', 'type')
            .addSelect(`SUM(exp.transaction)`, 'sum')
            .groupBy('exp.type')
            .where(
              `exp.user_id = :uid AND exp.date > :startDate AND exp.date < :endDate`,
              {
                uid: this.userInfo.uid,
                startDate: range.startDate,
                endDate: range.endDate,
              },
            )
            .getRawMany()
        : this.repo
            .createQueryBuilder('exp')
            .select('exp.type', 'type')
            .addSelect(`SUM(exp.transaction)`, 'sum')
            .groupBy('exp.type')
            .leftJoin('exp.account', 'acc')
            .where(
              `exp.user_id = :uid AND exp.date > :startDate AND exp.date < :endDate AND acc.include_in_bal = :showAllBal`,
              {
                uid: this.userInfo.uid,
                startDate: range.startDate,
                endDate: range.endDate,
                showAllBal: 1,
              },
            )
            .getRawMany())

      return res?.reduce((acc: any, cur: any) => {
        return {
          ...acc,
          [cur.type]: cur.sum,
        }
      }, {})
    } catch (e) {
      logError(e)
      return {
        income: 0,
        expense: 0,
        transfer: 0,
      }
    }
  }

  addExpense = async (data: Transaction, options: Options) => {
    return genPromise(async () => {
      const {
        account,
        category,
        additionalAccounts,
        cashback,
        transferTo,
        transaction,
        type,
        ...rest
      } = data || {}

      // -------------------- Sub entries & var ---------------------------------

      const categoryObj = await insertTypeObject(category, this.conn, Category)
      const accountObj: Account = await insertTypeObject(
        account,
        this.conn,
        Account,
      )

      const additionalAccountsStr = additionalAccounts?.length
        ? JSON.stringify(
            additionalAccounts.map(acc => acc.accound).push(accountObj.id),
          )
        : null
      const cashbackStr = cashback?.length
        ? JSON.stringify(cashback.map(acc => acc.accound))
        : null

      // -----------------------------------------------------------------------

      // ------ Main expense ------
      const expense = this.repo.create({
        ...rest,
        user_id: this.userInfo.uid,
        category: categoryObj,
        account: accountObj,
        additional_accounts: additionalAccountsStr,
        cashback: cashbackStr,
        transaction,
        type,
        is_linked_transaction: false,
      })
      const addExpense = () => this.repo.save(expense)

      // ----- Account linked with main expense -----
      const addAccount = () =>
        this.conn.getRepository(Account).update(
          { id: accountObj.id },
          {
            balance: calcTransaction(
              accountObj.balance,
              transaction,
              type === ExpenseType.transfer ? ExpenseType.expense : type,
            ),
          },
        )

      // -------------------- Transfer -------------------------------------
      if (type !== ExpenseType.transfer) {
        const xfrAccountObj: Account = await insertTypeObject(
          transferTo,
          this.conn,
          Account,
        )

        const transferAccount = () =>
          this.conn.getRepository(Account).update(
            { id: xfrAccountObj.id },
            {
              balance: calcTransaction(
                accountObj.balance,
                transaction,
                ExpenseType.income,
              ),
            },
          )

        return Promise.all([addExpense(), addAccount(), transferAccount()])
      }
      // -----------------------------------------------------------------------

      // ------ Expense from addtional accounts ------
      const addAdditionalExp = () =>
        additionalAccounts.map(async exp => {
          const subAccountObj: Account = await insertTypeObject(
            exp.accound,
            this.conn,
            Account,
          )

          // Sub expense
          const subExp = this.repo.create({
            ...rest,
            user_id: this.userInfo.uid,
            category: categoryObj,
            account: subAccountObj,
            additional_accounts: additionalAccountsStr,
            cashback: cashbackStr,
            transaction: exp.amount,
            type,
            is_linked_transaction: true,
          })
          const addSubExp = () => this.repo.save(subExp)

          // sub account
          const addSubAcc = () =>
            this.conn.getRepository(Account).update(
              { id: subAccountObj.id },
              {
                balance: calcTransaction(
                  subAccountObj.balance,
                  exp.amount,
                  type,
                ),
              },
            )

          return Promise.all([addSubExp(), addSubAcc()])
        })

      // ------- Cashback -------
      const addCashback = () =>
        cashback.map(async cb => {
          const subAccountObj: Account = await insertTypeObject(
            cb.accound,
            this.conn,
            Account,
          )

          // sub transaction
          const subExp = this.repo.create({
            ...rest,
            user_id: this.userInfo.uid,
            category: categoryObj,
            account: subAccountObj,
            additional_accounts: additionalAccountsStr,
            cashback: cashbackStr,
            transaction: cb.amount,
            type: ExpenseType.income,
            is_linked_transaction: true,
          })
          const addSubExp = () => this.repo.save(subExp)

          // sub account
          const addSubAcc = () =>
            this.conn.getRepository(Account).update(
              { id: subAccountObj.id },
              {
                balance: calcTransaction(
                  subAccountObj.balance,
                  cb.amount,
                  ExpenseType.income,
                ),
              },
            )

          return Promise.all([addSubExp(), addSubAcc()])
        })

      return Promise.all([
        addExpense(),
        addAccount(),
        addAdditionalExp(),
        addCashback(),
      ])
    }, options)
  }

  updateExpense = (id: string, data: Transaction, options: Options) => {
    return genPromise(async () => {
      const category = await insertTypeObject(
        data.category,
        this.conn,
        Category,
      )
      const account: Account = await insertTypeObject(
        data.account,
        this.conn,
        Account,
      )

      const updates = {
        ...(data as any),
        category,
        account,
      }

      const updateExpense = () => this.repo.update({ id }, updates)
      const updateAccount = () =>
        this.conn.getRepository(Account).update(
          { id: account.id },
          {
            balance: calcTransaction(
              account.balance,
              data.transaction,
              data.type,
            ),
          },
        )

      return Promise.all([updateExpense, updateAccount])
    }, options)
  }

  deleteExpense = (id: string, options: Options) => {
    return genPromise(async () => this.repo.delete({ id }), options)
  }
}
