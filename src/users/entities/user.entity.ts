import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  uniqueId: string;

  @Column()
  fname: string;

  @Column()
  lname: string;

  @Column({ nullable: true })
  middleName: string;

  @Column({ type: 'varchar', nullable: true })
  number: string;

  @Column({ type: 'text', nullable: true })
  address: string;

  @Column({ nullable: true })
  facebookAcc: string;

  @Column({ nullable: true })
  googleAcc: string;

  @Column({ unique: true })
  email: string;

  @Column({ unique: true })
  username: string;

  @Column({ select: false })
  password: string;

  @Column({ default: 'user' })
  role: string;
}
