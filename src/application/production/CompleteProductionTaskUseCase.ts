import { IProductionTaskRepository } from '../ports/IProductionTaskRepository';

export class CompleteProductionTaskUseCase {
  constructor(private readonly taskRepo: IProductionTaskRepository) {}

  async execute(taskId: string): Promise<void> {
    const task = await this.taskRepo.findById(taskId);
    if (!task) throw new Error('Task not found');

    task.applyComplete();

    await this.taskRepo.save(task);
  }
}
