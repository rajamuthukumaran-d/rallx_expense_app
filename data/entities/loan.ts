import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { Account } from './account'
import { Category } from './category'

@Entity('loan')
export class Loan {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  user_id!: string

  @Column()
  name!: string

  @ManyToOne(() => Category, { nullable: true })
  @JoinColumn()
  category: Category

  @ManyToOne(() => Account)
  @JoinColumn()
  account!: Account

  @Column()
  total_amount!: number

  @Column({ nullable: true })
  balance!: number

  @Column({ nullable: true })
  payment!: number

  @Column({ nullable: true })
  due_date!: Date

  @Column({ nullable: true })
  exp_date!: Date

  @Column({ nullable: true })
  interest!: number

  @Column({ nullable: true })
  fees!: number

  @Column({ nullable: true })
  description!: string
}
