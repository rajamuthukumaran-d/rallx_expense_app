import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('account_type')
export class AccountType {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  user_id!: string

  @Column({ unique: true })
  name!: string

  @Column({ nullable: true })
  description!: string
}
