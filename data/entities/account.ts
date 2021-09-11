import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { AccountType } from './accountType'

@Entity('account')
export class Account {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  user_id!: string

  @Column({ unique: true })
  name!: string

  @ManyToOne(() => AccountType)
  @JoinColumn()
  account_type!: AccountType

  @Column({ nullable: true })
  balance!: number

  @Column({ nullable: true })
  min_balance!: number

  @Column({ nullable: true })
  exp_date!: Date

  @Column({ nullable: true })
  due_date!: Date

  @Column({ nullable: true })
  description!: string
}
