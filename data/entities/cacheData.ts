import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('cache_data')
export class Account {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  user_id!: string

  @Column({ nullable: true })
  income!: number

  @Column({ nullable: true })
  expense!: number

  @Column({ nullable: true })
  balance!: number

  @Column({ nullable: true })
  exp_date!: Date

  @Column({ nullable: true })
  due_date!: Date

  @Column({ nullable: true })
  include_in_bal!: boolean

  @Column({ nullable: true })
  description!: string
}
