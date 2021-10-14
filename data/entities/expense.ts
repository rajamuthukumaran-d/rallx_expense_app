import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Account } from './account'
import { Category } from './category'

@Entity('expense')
export class Expense {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  user_id!: string

  @Column()
  name!: string

  @Column()
  type!: string

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn()
  category: Category

  @ManyToOne(() => Account)
  @JoinColumn()
  account!: Account

  @Column()
  transaction!: number

  @Column()
  date!: Date

  @Column()
  cashback!: Expense[]

  @Column()
  isCashback!: boolean

  @Column()
  exp_date!: Date

  @Column({ nullable: true })
  description!: string
}
