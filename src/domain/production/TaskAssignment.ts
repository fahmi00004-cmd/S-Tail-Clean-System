/**
 * TaskAssignment — passive record (value object semantics within the Production aggregate).
 * All fields are readonly after construction. No business logic. No approval workflow.
 * Replaced entirely on transfer — never mutated in place.
 */
export type TaskAssignmentSnapshot = {
  readonly id: string;
  readonly taskId: string;
  readonly assignedWorkerId: string;
  readonly assignedByUserId: string;
  readonly assignedAt: string;
};

export class TaskAssignment {
  readonly id: string;
  readonly taskId: string;
  readonly assignedWorkerId: string;
  readonly assignedByUserId: string;
  readonly assignedAt: string;

  constructor(props: {
    id: string;
    taskId: string;
    assignedWorkerId: string;
    assignedByUserId: string;
    assignedAt: string;
  }) {
    if (!props.id) throw new Error('TaskAssignment id is required.');
    if (!props.taskId) throw new Error('taskId is required.');
    if (!props.assignedWorkerId) throw new Error('assignedWorkerId is required.');
    if (!props.assignedByUserId) throw new Error('assignedByUserId is required.');
    if (!props.assignedAt) throw new Error('assignedAt is required.');

    this.id = props.id;
    this.taskId = props.taskId;
    this.assignedWorkerId = props.assignedWorkerId;
    this.assignedByUserId = props.assignedByUserId;
    this.assignedAt = props.assignedAt;
  }

  snapshot(): TaskAssignmentSnapshot {
    return {
      id: this.id,
      taskId: this.taskId,
      assignedWorkerId: this.assignedWorkerId,
      assignedByUserId: this.assignedByUserId,
      assignedAt: this.assignedAt,
    };
  }
}
