import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Floor } from './floor.entity';
@Entity('tables') export class Table { @PrimaryGeneratedColumn() id: number; @Column({ length: 50 }) name: string; @Column('int') seats: number; @Column({ length: 50 }) shape: string; @Column('int') width: number; @Column('int') height: number; @ManyToOne(() => Floor) @JoinColumn({ name: 'floor_id' }) floor: Floor; @Column('int') x_position: number; @Column('int') y_position: number; }
