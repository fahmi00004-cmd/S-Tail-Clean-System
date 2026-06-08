import { AggregateRoot } from '../common/AggregateRoot';
import { DomainEvent } from '../common/DomainEvent';
import { WorkType } from './WorkType';
import { TaskStatus } from './TaskStatus';
import { ProductionStage } from './ProductionStage';
import { TaskAssignment, TaskAssignmentSnapshot } from './TaskAssignment';
import { TaskTransfer, TaskTransferSnapshot } from './TaskTransfer';
import { ProductionStateMachine } from './ProductionStateMachine';

// ─── Snapshot ────────────────────────────────────────────────────────────────

export type ProductionTaskSnapshot = {
  readonly id: string;
  readonly orderId: string;
  readonly orderItemId: string;
  readonly workType: WorkType;
  readonly stage: ProductionStage;
  readonly status: TaskStatus;
  readonly startedAt?: string;
  readonly completedAt?: string;
  readonly dueAt: string;
  readonly assignment?: TaskAssignmentSnapshot;
  readonly transfers: TaskTransferSnapshot[];
  readonly createdAt: string;
};

// ─── Domain Events ───────────────────────────────────────────────────────────

export class ProductionTaskCreatedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public readonly orderId: string,
    public readonly orderItemId: string,
    public readonly workType: WorkType
  ) {
    super(aggregateId, 'ProductionTaskCreated');
  }
}

export class ProductionTaskStartedEvent extends DomainEvent {
  constructor(aggregateId: string, public readonly workerId?: string) {
    super(aggregateId, 'ProductionTaskStarted');
  }
}

export class ProductionTaskCompletedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public readonly workerId?: string,
    public readonly stage?: ProductionStage
  ) {
    super(aggregateId, 'ProductionTaskCompleted');
  }
}

export class ProductionTaskAssignedEvent extends DomainEvent {
  constructor(aggregateId: string, public readonly workerId: string) {
    super(aggregateId, 'ProductionTaskAssigned');
  }
}

export class ProductionTaskTransferredEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public readonly fromWorkerId: string,
    public readonly toWorkerId: string
  ) {
    super(aggregateId, 'ProductionTaskTransferred');
  }
}

export class ProductionTaskStageAdvancedEvent extends DomainEvent {
  constructor(
    aggregateId: string,
    public readonly fromStage: ProductionStage,
    public readonly toStage: ProductionStage
  ) {
    super(aggregateId, 'ProductionTaskStageAdvanced');
  }
}

export class ProductionTaskCancelledEvent extends DomainEvent {
  constructor(aggregateId: string, public readonly reason?: string) {
    super(aggregateId, 'ProductionTaskCancelled');
  }
}

// ─── Aggregate ───────────────────────────────────────────────────────────────

export class ProductionTask extends AggregateRoot<string> {
  readonly orderId: string;
  readonly orderItemId: string;
  readonly workType: WorkType;
  readonly createdAt: string;
  readonly dueAt: string;

  stage: ProductionStage;
  status: TaskStatus;
  startedAt?: string;
  completedAt?: string;
  assignment?: TaskAssignment;

  private _transfers: TaskTransfer[] = [];

  get transfers(): ReadonlyArray<TaskTransfer> {
    return this._transfers;
  }

  // ─── Private constructor — use create() or reconstitute() ─────────────────

  private constructor(props: {
    id: string;
    orderId: string;
    orderItemId: string;
    workType: WorkType;
    dueAt: string;
    stage: ProductionStage;
    status: TaskStatus;
    startedAt?: string;
    completedAt?: string;
    assignment?: TaskAssignment;
    transfers: TaskTransfer[];
    createdAt: string;
  }) {
    super(props.id);
    if (!props.orderId) throw new Error('orderId is required.');
    if (!props.orderItemId) throw new Error('orderItemId is required.');
    if (!props.workType) throw new Error('workType is required.');
    if (!props.dueAt) throw new Error('dueAt is required.');

    this.orderId = props.orderId;
    this.orderItemId = props.orderItemId;
    this.workType = props.workType;
    this.dueAt = props.dueAt;
    this.stage = props.stage;
    this.status = props.status;
    this.startedAt = props.startedAt;
    this.completedAt = props.completedAt;
    this.assignment = props.assignment;
    this._transfers = props.transfers;
    this.createdAt = props.createdAt;
  }

  // ─── Factory: new task (emits domain event) ───────────────────────────────

  static create(props: {
    id: string;
    orderId: string;
    orderItemId: string;
    workType: WorkType;
    dueAt: string;
  }): ProductionTask {
    const task = new ProductionTask({
      id: props.id,
      orderId: props.orderId,
      orderItemId: props.orderItemId,
      workType: props.workType,
      dueAt: props.dueAt,
      stage: ProductionStage.CUT,
      status: TaskStatus.PENDING,
      transfers: [],
      createdAt: new Date().toISOString(),
    });
    task.addDomainEvent(
      new ProductionTaskCreatedEvent(task.id, task.orderId, task.orderItemId, task.workType)
    );
    return task;
  }

  // ─── Factory: rehydrate from persistence (no domain events emitted) ───────

  static reconstitute(snapshot: ProductionTaskSnapshot): ProductionTask {
    return new ProductionTask({
      id: snapshot.id,
      orderId: snapshot.orderId,
      orderItemId: snapshot.orderItemId,
      workType: snapshot.workType,
      dueAt: snapshot.dueAt,
      stage: snapshot.stage,
      status: snapshot.status,
      startedAt: snapshot.startedAt,
      completedAt: snapshot.completedAt,
      assignment: snapshot.assignment
        ? new TaskAssignment(snapshot.assignment)
        : undefined,
      transfers: snapshot.transfers.map((t) => new TaskTransfer(t)),
      createdAt: snapshot.createdAt,
    });
  }

  // ─── State transitions (all via StateMachine) ─────────────────────────────

  applyStart(): void {
    this.status = ProductionStateMachine.transition(this.status, 'START');
    if (!this.startedAt) {
      this.startedAt = new Date().toISOString();
    }
    this.addDomainEvent(new ProductionTaskStartedEvent(this.id, this.assignment?.assignedWorkerId));
  }

  applyComplete(): void {
    this.status = ProductionStateMachine.transition(this.status, 'COMPLETE');
    this.completedAt = new Date().toISOString();
    this.addDomainEvent(
      new ProductionTaskCompletedEvent(this.id, this.assignment?.assignedWorkerId, this.stage)
    );
  }

  applyAssignment(assignment: TaskAssignment): void {
    this.status = ProductionStateMachine.transition(this.status, 'ASSIGN');
    this.assignment = assignment;
    this.addDomainEvent(new ProductionTaskAssignedEvent(this.id, assignment.assignedWorkerId));
  }

  applyTransfer(transfer: TaskTransfer): void {
    ProductionStateMachine.transition(this.status, 'TRANSFER'); // validates — result discarded
    this._transfers.push(transfer);
    // Replace assignment with new passive record pointing to the new worker
    this.assignment = new TaskAssignment({
      id: transfer.id,
      taskId: this.id,
      assignedWorkerId: transfer.toWorkerId,
      assignedByUserId: transfer.transferredByUserId,
      assignedAt: transfer.transferredAt,
    });
    this.status = TaskStatus.ASSIGNED;
    this.addDomainEvent(
      new ProductionTaskTransferredEvent(this.id, transfer.fromWorkerId, transfer.toWorkerId)
    );
  }

  /**
   * Applies a stage advance. The next stage must be provided by the caller
   * (computed via ProductionWorkflowPolicy.nextStage) — the entity does NOT
   * contain stage progression logic.
   */
  applyStageAdvance(nextStage: ProductionStage): void {
    const fromStage = this.stage;
    this.stage = nextStage;
    this.addDomainEvent(new ProductionTaskStageAdvancedEvent(this.id, fromStage, nextStage));
  }

  applyCancel(reason?: string): void {
    this.status = ProductionStateMachine.transition(this.status, 'CANCEL');
    this.addDomainEvent(new ProductionTaskCancelledEvent(this.id, reason));
  }

  // ─── Delay helpers (read-only, no side effects) ───────────────────────────

  isDelayed(): boolean {
    return (
      new Date().toISOString() > this.dueAt &&
      this.status !== TaskStatus.COMPLETED &&
      this.status !== TaskStatus.CANCELLED
    );
  }

  delayDays(): number {
    if (!this.isDelayed()) return 0;
    const due = new Date(this.dueAt).getTime();
    return Math.floor((Date.now() - due) / 86_400_000);
  }

  // ─── Snapshot ─────────────────────────────────────────────────────────────

  snapshot(): ProductionTaskSnapshot {
    return {
      id: this.id,
      orderId: this.orderId,
      orderItemId: this.orderItemId,
      workType: this.workType,
      stage: this.stage,
      status: this.status,
      startedAt: this.startedAt,
      completedAt: this.completedAt,
      dueAt: this.dueAt,
      assignment: this.assignment?.snapshot(),
      transfers: this._transfers.map((t) => t.snapshot()),
      createdAt: this.createdAt,
    };
  }
}
