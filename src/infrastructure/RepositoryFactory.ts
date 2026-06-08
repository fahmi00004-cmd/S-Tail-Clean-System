import { DexieOrderRepository } from './repositories/DexieOrderRepository';
import { DexieInventoryRepository } from './repositories/DexieInventoryRepository';
import { DexieAccountingRepository } from './repositories/DexieAccountingRepository';
import { DexieWorkerRepository } from './repositories/DexieWorkerRepository';
import { db } from './db/AppDatabase';
import { Worker } from '../domain/entities/Worker';

export class DexieRepositoryFactory {
  static create() {
    return {
      orderRepository: new DexieOrderRepository(),
      stockRepository: new DexieInventoryRepository(),
      accountingRepository: new DexieAccountingRepository(),
      workerRepository: new DexieWorkerRepository(),
    };
  }

  static async seedWorkers(): Promise<void> {
    const existing = await db.workers.count();
    if (existing > 0) {
      return;
    }
    const workers = [
      new Worker('worker-1', 'Hassan', 'CUTTER', 120),
      new Worker('worker-2', 'Salma', 'SEWER', 110),
      new Worker('worker-3', 'Mona', 'GRAMER', 105),
      new Worker('worker-4', 'Omar', 'IRONER', 100),
      new Worker('worker-5', 'Laila', 'RECEIVER', 90),
    ];
    await db.workers.bulkPut(workers);
  }
}
