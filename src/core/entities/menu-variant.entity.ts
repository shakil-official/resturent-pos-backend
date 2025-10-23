import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { MenuItem } from './menu-item.entity';
@Entity('menu_variants') export class MenuVariant { @PrimaryGeneratedColumn() id: number; @ManyToOne(() => MenuItem) @JoinColumn({ name: 'menu_item_id' }) menu_item: MenuItem; @Column({ length: 150 }) name: string; @Column('decimal', { precision: 10, scale: 2 }) price: number; }
