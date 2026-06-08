import { IProductionTaskRepository } from '../ports/IProductionTaskRepository';
import { TaskTransfer } from '../../domain/production/TaskTransfer';

export class TransferProductionTaskUseCase {
  constructor(private readonly taskRepo: IProductionTaskRepository) {}

  async execute(input: {
    taskId: string;
    fromWorkerId: string;
    toWorkerId: string;
    transferredByUserId: string;
    reason: string;
  }): Promise<void> {
    const task = await this.taskRepo.findById(input.taskId);
    if (!task) throw new Error('Task not found');

    const transfer = new TaskTransfer({
      id: `transfer-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      taskId: task.id,
      fromWorkerId: input.fromWorkerId,
      toWorkerId: input.toWorkerId,
      transferredByUserId: input.transferredByUserId,
      reason: input.reason,
      transferredAt: new Date().toISOString(),
    });

    task.applyTransfer(transfer);

    await this.taskRepo.save(task);
  }
}
