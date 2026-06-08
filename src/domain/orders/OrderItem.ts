import { MeasurementValue } from '../catalog/MeasurementValue';

export type OrderItemSnapshot = {
  id: string;
  pieceTypeId: string;
  modelId: string;
  quantity: number;
  measurements: { measurementDefinitionId: string; value: number }[];
};

export class OrderItem {
  readonly id: string;
  readonly pieceTypeId: string;
  readonly modelId: string;
  readonly quantity: number;
  readonly measurements: MeasurementValue[];

  constructor(
    id: string,
    pieceTypeId: string,
    modelId: string,
    quantity: number,
    measurements: MeasurementValue[] = []
  ) {
    if (!id) throw new Error('OrderItem id is required.');
    if (!pieceTypeId) throw new Error('pieceTypeId is required.');
    if (!modelId) throw new Error('modelId is required.');
    if (!Number.isInteger(quantity) || quantity <= 0) throw new Error('quantity must be a positive integer.');

    this.id = id;
    this.pieceTypeId = pieceTypeId;
    this.modelId = modelId;
    this.quantity = quantity;
    this.measurements = measurements;
  }

  snapshot(): OrderItemSnapshot {
    return {
      id: this.id,
      pieceTypeId: this.pieceTypeId,
      modelId: this.modelId,
      quantity: this.quantity,
      measurements: this.measurements.map((m) => ({ measurementDefinitionId: m.measurementDefinitionId, value: m.value })),
    };
  }
}
