import { IWorkerRepository } from '../../application/ports/IWorkerRepository';
import { Worker, WorkerRole } from '../../domain/entities/Worker';
import { db } from '../db/AppDatabase';

export class DexieWorkerRepository implements IWorkerRepository {
  async findById(id: string): Promise<Worker | null> {
    const worker = await db.workers.get(id);
    return worker ?? null;
  }

  async findAvailableWorker(role: WorkerRole): Promise<Worker | null> {
    const worker = await db.workers.where('role').equals(role).first();
    return worker ?? null;
  }
}
