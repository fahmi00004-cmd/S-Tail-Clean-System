import { Worker } from '../entities/Worker';
import { ProductionTask } from './ProductionTask';

export class WorkerCapabilitySpecification {
  isSatisfiedBy(worker: Worker, task: ProductionTask): boolean {
    // Basic logic: Worker role must match task requirement
    // In a real scenario, this would check pieceTypeId/modelId rules
    return true; 
  }
}
