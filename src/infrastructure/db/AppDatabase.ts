import Dexie from 'dexie';
import { OrderSnapshot } from '../../domain/orders/Order';
import { Worker } from '../../domain/entities/Worker';
import { InventoryItem } from '../../domain/entities/InventoryItem';
import { JournalEntry } from '../../domain/accounting/JournalEntry';

export class AppDatabase extends Dexie {
  orders!: Dexie.Table<OrderSnapshot, string>;
  workers!: Dexie.Table<Worker, string>;
  inventory!: Dexie.Table<InventoryItem, string>;
  journals!: Dexie.Table<JournalEntry, string>;

  constructor() {
    super('TailorSystemDb');
    this.version(1).stores({
      orders: 'id,orderNumber,status,workflowStep',
      workers: 'id,role',
      inventory: 'id,description,createdAt',
      journals: 'id,date',
    });
  }
}

export const db = new AppDatabase();
