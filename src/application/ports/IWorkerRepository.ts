import { Worker, WorkerRole } from '../../domain/entities/Worker';

export interface IWorkerRepository {
  findById(id: string): Promise<Worker | null>;
  findAvailableWorker(role: WorkerRole): Promise<Worker | null>;
}
