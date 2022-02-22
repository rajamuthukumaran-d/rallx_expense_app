import { Connection, Repository } from 'typeorm'
import { RepoData } from '..'
import { AuthObject } from '../../components/Authendication'
import {
  genPromise,
  insertTypeObject,
  Options,
} from '../../utils/functionCreater'
import { Category } from '../entities/category'
import { CategoryData } from '../interface/category'

export class CategoryController {
  private repo: Repository<Category>

  private conn: Connection

  private userInfo: AuthObject

  constructor(args: RepoData) {
    this.repo = args.conn.getRepository(Category)
    this.conn = args.conn
    this.userInfo = args.authInfo
  }

  getAllCategories = (options?: Options): Promise<Category[]> => {
    return genPromise(
      () => this.repo.find({ user_id: this.userInfo.uid }),
      options,
    )
  }

  getCategory = (id: string, options?: Options): Promise<Category> => {
    return genPromise(() => this.repo.findOne({ id }), options)
  }

  addCategories = (data: CategoryData, options?: Options): Promise<any> => {
    const parentCategories = insertTypeObject(
      data.parent_category,
      this.conn,
      Category,
    )

    return genPromise(() => {
      const newCategory = this.repo.create({
        ...data,
        user_id: this.userInfo.uid,
        parent_category: parentCategories,
      })
      return this.repo.save(newCategory)
    }, options)
  }

  updateCategory = (
    id: string,
    data: Category,
    options?: Options,
  ): Promise<any> => {
    return genPromise(() => this.repo.update({ id }, data), options)
  }

  removeCategory = (id: string, options?: Options): Promise<any> => {
    return genPromise(() => this.repo.delete({ id }), options)
  }
}
