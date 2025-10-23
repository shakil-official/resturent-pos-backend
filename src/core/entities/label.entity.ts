import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('labels') export class Label { @PrimaryGeneratedColumn() id: number; @Column({ length: 150 }) name: string; @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string; }
