import { Connection, Repository } from 'typeorm'
import { RepoData } from '..'
import { AuthObject } from '../../Components/Authendication'
import { genPromise, Options } from '../../utils/functionCreater'
import { Account } from '../entities/account'

export type AccountData = {
  name: string
  balance?: number
  min_balance?: number
  exp_date?: Date
  due_date?: Date
  description?: string
}

export class AccountController {
  private repo: Repository<Account>

  private conn: Connection

  private userInfo: AuthObject

  constructor(args: RepoData) {
    this.repo = args.conn.getRepository(Account)
    this.conn = args.conn
    this.userInfo = args.authInfo
  }

  getAllAccounts = (options?: Options): Promise<Account[]> => {
    return genPromise(
      () => this.repo.find({ user_id: this.userInfo.uid }),
      options,
    )
  }

  getAccount = (id: string, options?: Options): Promise<Account> => {
    return genPromise(() => this.repo.findOne({ id }), options)
  }

  addAccount = (data: AccountData, options?: Options): Promise<any> => {
    return genPromise(() => {
      const newAccount = this.repo.create({
        ...data,
        user_id: this.userInfo.uid,
      })
      return this.repo.save(newAccount)
    }, options)
  }

  updateAccount = (
    id: string,
    data: AccountData,
    options?: Options,
  ): Promise<any> => {
    return genPromise(() => this.repo.update({ id }, data), options)
  }

  removeAccount = (id: string, options?: Options): Promise<any> => {
    return genPromise(() => this.repo.delete({ id }), options)
  }
}
