import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm'

@Entity('user')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @PrimaryColumn({ unique: true })
  username!: string

  @Column()
  name!: string

  @Column({ nullable: true })
  authId!: string
}
