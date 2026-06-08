import { ProductionTask } from '../../domain/production/ProductionTask';
import { TaskStatus } from '../../domain/production/TaskStatus';

export interface IProductionTaskRepository {
  findById(id: string): Promise<ProductionTask | null>;
  save(task: ProductionTask): Promise<void>;
  findByOrderItemId(orderItemId: string): Promise<ProductionTask[]>;
  findByOrderId(orderId: string): Promise<ProductionTask[]>;
  findByWorkerAndStatus(workerId: string, status: TaskStatus): Promise<ProductionTask[]>;
  findCompletedByWorkerInPeriod(workerId: string, from: string, to: string): Promise<ProductionTask[]>;
  findOverdue(asOf: string): Promise<ProductionTask[]>;
}
