import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Customer } from './customer.entity';
import { Table } from './table.entity';
@Entity('reservations') export class Reservation { @PrimaryGeneratedColumn() id: number; @ManyToOne(() => Customer) @JoinColumn({ name: 'customer_id' }) customer: Customer; @Column('int') party_size: number; @Column('timestamp') date_time: Date; @Column('int') duration: number; @Column({ length: 255, nullable: true }) notes: string; }
