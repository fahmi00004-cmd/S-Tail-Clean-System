import { IProductionTaskRepository } from '../ports/IProductionTaskRepository';
import { ProductionWorkflowPolicy } from '../../domain/production/ProductionWorkflowPolicy';

/**
 * Advances a ProductionTask to the next stage in the workflow.
 * Stage progression logic lives in ProductionWorkflowPolicy — not in the entity.
 */
export class AdvanceProductionTaskUseCase {
  constructor(private readonly taskRepo: IProductionTaskRepository) {}

  async execute(taskId: string): Promise<void> {
    const task = await this.taskRepo.findById(taskId);
    if (!task) throw new Error('Task not found');

    const nextStage = ProductionWorkflowPolicy.nextStage(task.stage);
    if (!nextStage) {
      throw new Error(`Task is already at the final stage: ${task.stage}`);
    }

    task.applyStageAdvance(nextStage);

    await this.taskRepo.save(task);
  }
}
