import { Connection, Repository } from 'typeorm'
import { RepoData } from '..'
import { AuthObject } from '../../components/Authendication'
import {
  genPromise,
  Options,
  insertTypeObject,
} from '../../utils/functionCreater'
import { Account } from '../entities/account'
import { Category } from '../entities/category'
import { Loan } from '../entities/loan'
import { LoanData } from '../interface/loan'

export class LoanController {
  private repo: Repository<Loan>

  private conn: Connection

  private userInfo: AuthObject

  constructor(args: RepoData) {
    this.repo = args.conn.getRepository(Loan)
    this.conn = args.conn
    this.userInfo = args.authInfo
  }

  getAllLoans = (options?: Options): Promise<Loan[]> => {
    return genPromise(
      () => this.repo.find({ user_id: this.userInfo.uid }),
      options,
    )
  }

  getLoan = (id: string, options?: Options): Promise<Loan> => {
    return genPromise(() => this.repo.findOne({ id }), options)
  }

  addLoan = (data: LoanData, options?: Options): Promise<any> => {
    return genPromise(async () => {
      const category = await insertTypeObject(
        data.category,
        this.conn,
        Category,
      )
      const account = await insertTypeObject(data.account, this.conn, Account)

      const newLoan = this.repo.create({
        ...data,
        user_id: this.userInfo.uid,
        account,
        category,
      })
      return this.repo.save(newLoan)
    }, options)
  }

  updateLoan = (
    id: string,
    data: LoanData,
    options?: Options,
  ): Promise<any> => {
    return genPromise(async () => {
      const category = await insertTypeObject(
        data.category,
        this.conn,
        Category,
      )
      const account = await insertTypeObject(data.account, this.conn, Account)

      const updatedLoan = {
        ...data,
        account,
        category,
      }

      return this.repo.update({ id }, updatedLoan)
    }, options)
  }

  removeLoan = (id: string, options?: Options): Promise<any> => {
    return genPromise(() => this.repo.delete({ id }), options)
  }
}
