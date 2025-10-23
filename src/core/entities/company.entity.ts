import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Plan } from './plan.entity';

@Entity('companies')
export class Company {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) name: string;
  @Column('decimal', { precision: 12, scale: 2 }) revenue: number;
  @Column('date') join_date: string;
  @ManyToOne(() => Plan) @JoinColumn({ name: 'plan_id' }) plan: Plan;
  @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
