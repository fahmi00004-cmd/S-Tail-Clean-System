import { ProductionStage } from './ProductionStage';
import { WorkType } from './WorkType';

/**
 * Ordered sequence of production stages — authoritative definition.
 * No other file may define or reorder this sequence.
 */
export const STAGE_SEQUENCE: readonly ProductionStage[] = Object.freeze([
  ProductionStage.CUT,
  ProductionStage.SEW,
  ProductionStage.GRAMA,
  ProductionStage.TAQTAQA,
  ProductionStage.IRON,
  ProductionStage.RECEIVED,
]);

/**
 * Maps each WorkType to the stage it produces output at.
 * Used to set the initial stage of a ProductionTask based on its WorkType.
 */
export const WORK_TYPE_TO_STAGE: Readonly<Record<WorkType, ProductionStage>> = Object.freeze({
  [WorkType.CUT]:     ProductionStage.CUT,
  [WorkType.SEW]:     ProductionStage.SEW,
  [WorkType.GRAMA]:   ProductionStage.GRAMA,
  [WorkType.TAQTAQA]: ProductionStage.TAQTAQA,
  [WorkType.IRON]:    ProductionStage.IRON,
});

/**
 * Pure policy class for production workflow rules.
 * No state, no side effects — only stage progression logic.
 * Application layer use cases call this to determine next stage.
 */
export class ProductionWorkflowPolicy {
  /**
   * Returns the next stage after the given stage, or null if already at the final stage.
   */
  static nextStage(current: ProductionStage): ProductionStage | null {
    const idx = STAGE_SEQUENCE.indexOf(current);
    if (idx < 0 || idx === STAGE_SEQUENCE.length - 1) return null;
    return STAGE_SEQUENCE[idx + 1];
  }

  /**
   * Returns true if the given stage is the final stage in the workflow.
   */
  static isFinalStage(stage: ProductionStage): boolean {
    return stage === ProductionStage.RECEIVED;
  }

  /**
   * Returns the production stage that corresponds to the given WorkType.
   * Throws if no mapping exists.
   */
  static stageForWorkType(workType: WorkType): ProductionStage {
    const stage = WORK_TYPE_TO_STAGE[workType];
    if (!stage) throw new Error(`No stage mapping for WorkType: ${workType}`);
    return stage;
  }

  /**
   * Returns true if advancing from `from` to `to` is a valid single-step progression.
   */
  static isValidTransition(from: ProductionStage, to: ProductionStage): boolean {
    const fromIdx = STAGE_SEQUENCE.indexOf(from);
    const toIdx   = STAGE_SEQUENCE.indexOf(to);
    return toIdx === fromIdx + 1;
  }
}
