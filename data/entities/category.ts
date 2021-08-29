import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm'
import { User } from './user'

@Entity('category')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @OneToOne(() => User)
  @JoinColumn()
  user: User

  @Column()
  name!: string

  @ManyToOne(() => Category)
  @JoinColumn()
  parent_category: Category

  @Column({ nullable: true })
  description!: string
}
