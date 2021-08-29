import { Connection, Repository } from 'typeorm'
import { genPromise, Options } from '../../utils/functionCreater'
import { User } from '../entities/user'

export class UserController {
  private repo: Repository<User>

  constructor(conn: Connection) {
    this.repo = conn.getRepository(User)
  }

  getAllUser = (options?: Options): Promise<User[]> => {
    return genPromise(() => this.repo.find(), options)
  }

  getUser = (id: string, options?: Options): Promise<User> => {
    return genPromise(() => this.repo.findOne(id), options)
  }

  addUser = (data: User, options?: Options): Promise<any> => {
    return genPromise(() => {
      const newUser = this.repo.create(data)
      return this.repo.save(newUser)
    }, options)
  }

  updateUser = (id: string, data: User, options?: Options): Promise<any> => {
    return genPromise(() => this.repo.update({ id }, data), options)
  }

  removeUser = (id: string, options?: Options): Promise<any> => {
    return genPromise(() => this.repo.delete({ id }), options)
  }
}
