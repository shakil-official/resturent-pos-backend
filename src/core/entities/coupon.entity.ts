import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('coupons') export class Coupon { @PrimaryGeneratedColumn() id: number; @Column({ length: 50 }) code: string; @Column('decimal', { precision: 10, scale: 2 }) discount_price: number; }
