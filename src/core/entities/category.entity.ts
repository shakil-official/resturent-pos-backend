import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('categories') export class Category { @PrimaryGeneratedColumn() id: number; @Column({ length: 150 }) name: string; @Column({ length: 255, nullable: true }) description: string; @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string; }
