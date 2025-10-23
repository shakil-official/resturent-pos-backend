import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from './category.entity';
@Entity('menu_items') export class MenuItem { @PrimaryGeneratedColumn() id: number; @Column({ length: 150 }) name: string; @Column({ length: 255, nullable: true }) description: string; @Column('decimal', { precision: 10, scale: 2 }) price: number; @ManyToOne(() => Category) @JoinColumn({ name: 'category_id' }) category: Category; @Column({ type: 'enum', enum: ['active','inactive'], default: 'active' }) status: string; }
