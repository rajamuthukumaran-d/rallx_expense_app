import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Account } from './account'
import { Category } from './category'
import { User } from './user'

@Entity('expense')
export class Expense {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @OneToOne(() => User)
  @JoinColumn()
  user: User

  @Column()
  name!: string

  @Column()
  type!: 'income' | 'expense'

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn()
  category: Category

  @ManyToOne(() => Account)
  @JoinColumn()
  account!: Account

  @Column()
  transaction!: number

  @Column({ nullable: true })
  description!: string
}
