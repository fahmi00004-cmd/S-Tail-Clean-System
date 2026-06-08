import { IProductionTaskRepository } from '../ports/IProductionTaskRepository';

export class StartProductionTaskUseCase {
  constructor(private readonly taskRepo: IProductionTaskRepository) {}

  async execute(taskId: string): Promise<void> {
    const task = await this.taskRepo.findById(taskId);
    if (!task) throw new Error('Task not found');

    task.applyStart();

    await this.taskRepo.save(task);
  }
}
