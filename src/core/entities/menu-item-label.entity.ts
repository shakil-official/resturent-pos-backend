import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { MenuItem } from './menu-item.entity';
import { Label } from './label.entity';
@Entity('menu_item_labels') export class MenuItemLabel { @PrimaryGeneratedColumn() id: number; @ManyToOne(() => MenuItem) @JoinColumn({ name: 'menu_item_id' }) menu_item: MenuItem; @ManyToOne(() => Label) @JoinColumn({ name: 'label_id' }) label: Label; }
