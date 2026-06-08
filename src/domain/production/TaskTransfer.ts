export type TaskTransferSnapshot = {
  id: string;
  taskId: string;
  fromWorkerId: string;
  toWorkerId: string;
  transferredByUserId: string;
  transferredAt: string;
  reason: string;
};

export class TaskTransfer {
  readonly id: string;
  readonly taskId: string;
  readonly fromWorkerId: string;
  readonly toWorkerId: string;
  readonly transferredByUserId: string;
  readonly transferredAt: string;
  readonly reason: string;

  constructor(props: {
    id: string;
    taskId: string;
    fromWorkerId: string;
    toWorkerId: string;
    transferredByUserId: string;
    transferredAt: string;
    reason: string;
  }) {
    if (!props.id) throw new Error('TaskTransfer id is required.');
    if (!props.taskId) throw new Error('taskId is required.');
    if (!props.fromWorkerId) throw new Error('fromWorkerId is required.');
    if (!props.toWorkerId) throw new Error('toWorkerId is required.');
    if (!props.transferredByUserId) throw new Error('transferredByUserId is required.');
    if (!props.reason) throw new Error('reason is required.');

    this.id = props.id;
    this.taskId = props.taskId;
    this.fromWorkerId = props.fromWorkerId;
    this.toWorkerId = props.toWorkerId;
    this.transferredByUserId = props.transferredByUserId;
    this.transferredAt = props.transferredAt;
    this.reason = props.reason;
  }

  snapshot(): TaskTransferSnapshot {
    return {
      id: this.id,
      taskId: this.taskId,
      fromWorkerId: this.fromWorkerId,
      toWorkerId: this.toWorkerId,
      transferredByUserId: this.transferredByUserId,
      transferredAt: this.transferredAt,
      reason: this.reason,
    };
  }
}
