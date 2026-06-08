import { IProductionTaskRepository } from '../ports/IProductionTaskRepository';
import { IWorkerRepository } from '../ports/IWorkerRepository';
import { WorkerCapabilitySpecification } from '../../domain/production/WorkerCapabilitySpecification';
import { TaskAssignment } from '../../domain/production/TaskAssignment';

export class AssignProductionTaskUseCase {
  constructor(
    private readonly taskRepo: IProductionTaskRepository,
    private readonly workerRepo: IWorkerRepository,
    private readonly capabilitySpec: WorkerCapabilitySpecification
  ) {}

  async execute(input: {
    taskId: string;
    workerId: string;
    assignedByUserId: string;
  }): Promise<void> {
    const task = await this.taskRepo.findById(input.taskId);
    if (!task) throw new Error('Task not found');

    const worker = await this.workerRepo.findById(input.workerId);
    if (!worker) throw new Error('Worker not found');

    if (!this.capabilitySpec.isSatisfiedBy(worker, task)) {
      throw new Error('Worker is not capable of performing this task');
    }

    const assignment = new TaskAssignment({
      id: `assign-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      taskId: task.id,
      assignedWorkerId: worker.id,
      assignedByUserId: input.assignedByUserId,
      assignedAt: new Date().toISOString(),
    });

    task.applyAssignment(assignment);

    await this.taskRepo.save(task);
  }
}
