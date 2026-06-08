export type WorkerRole = 'CUTTER' | 'SEWER' | 'GRAMER' | 'IRONER' | 'RECEIVER';

export class Worker {
  readonly id: string;
  readonly name: string;
  readonly role: WorkerRole;
  readonly hourlyRate: number;

  constructor(id: string, name: string, role: WorkerRole, hourlyRate: number) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.hourlyRate = hourlyRate;
  }
}
