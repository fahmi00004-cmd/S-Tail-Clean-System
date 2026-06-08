import { TaskStatus } from './TaskStatus';

type Action = 'ASSIGN' | 'START' | 'COMPLETE' | 'CANCEL' | 'TRANSFER';

const ALLOWED_FROM: Record<Action, TaskStatus[]> = {
  ASSIGN:   [TaskStatus.PENDING],
  START:    [TaskStatus.PENDING, TaskStatus.ASSIGNED],
  COMPLETE: [TaskStatus.IN_PROGRESS],
  CANCEL:   [TaskStatus.PENDING, TaskStatus.ASSIGNED, TaskStatus.IN_PROGRESS],
  TRANSFER: [TaskStatus.ASSIGNED, TaskStatus.IN_PROGRESS],
};

const RESULT_STATUS: Record<Action, TaskStatus> = {
  ASSIGN:   TaskStatus.ASSIGNED,
  START:    TaskStatus.IN_PROGRESS,
  COMPLETE: TaskStatus.COMPLETED,
  CANCEL:   TaskStatus.CANCELLED,
  TRANSFER: TaskStatus.ASSIGNED,
};

/**
 * Pure state machine for ProductionTask lifecycle.
 * Owns all valid status transitions — no business logic, no side effects.
 */
export class ProductionStateMachine {
  /**
   * Returns the resulting status after performing the action.
   * Throws if the transition is not allowed from the current status.
   */
  static transition(current: TaskStatus, action: Action): TaskStatus {
    const allowed = ALLOWED_FROM[action];
    if (!allowed.includes(current)) {
      throw new Error(
        `Invalid transition: cannot perform '${action}' from status '${current}'. ` +
        `Allowed from: [${allowed.join(', ')}]`
      );
    }
    return RESULT_STATUS[action];
  }

  /** Returns true if the action is valid from the current status, without throwing. */
  static canPerform(current: TaskStatus, action: Action): boolean {
    return ALLOWED_FROM[action].includes(current);
  }
}
