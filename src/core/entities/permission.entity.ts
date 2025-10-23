import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('permissions')
export class Permission { @PrimaryGeneratedColumn() id: number; @Column({ length: 150 }) name: string; @Column({ length: 150, unique: true }) key: string; }
