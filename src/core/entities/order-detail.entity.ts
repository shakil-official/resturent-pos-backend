import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Order } from './order.entity';
import { Category } from './category.entity';
import { MenuItem } from './menu-item.entity';
@Entity('order_details') export class OrderDetail { @PrimaryGeneratedColumn() id: number; @ManyToOne(() => Order) @JoinColumn({ name: 'order_id' }) order: Order; @ManyToOne(() => Category) @JoinColumn({ name: 'category_id' }) category: Category; @ManyToOne(() => MenuItem) @JoinColumn({ name: 'menu_item_id' }) menu_item: MenuItem; @Column('decimal', { precision: 10, scale: 2 }) price: number; @Column('simple-json', { nullable: true }) variants: any; }
