import { Worker } from '../entities/Worker';
import { ProductionTask } from './ProductionTask';

/**
 * WorkerRateSpecification — pure evaluator.
 * Determines whether a rate rule applies to a given worker/task combination.
 * No persistence. No state. No DTO responsibility.
 */
export class WorkerRateSpecification {
  isSatisfiedBy(_worker: Worker, _task: ProductionTask): boolean {
    // Placeholder: always true until rate rules are defined in Phase 3.
    return true;
  }

  /**
   * Returns the applicable rate for the worker/task combination.
   * Delegates to rate tables in Phase 3 — returns hourlyRate as default.
   */
  getRateFor(worker: Worker, _task: ProductionTask): number {
    return worker.hourlyRate;
  }
}
