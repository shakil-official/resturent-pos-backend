import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('kots') export class Kot { @PrimaryGeneratedColumn() id: number; @Column({ length: 150 }) name: string; @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string; }
