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
