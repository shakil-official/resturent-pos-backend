import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('plans')
export class Plan {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 150 }) name: string;
  @Column('decimal', { precision: 10, scale: 2 }) price: number;
  @Column('simple-json', { nullable: true }) features: string[];
  @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
}
