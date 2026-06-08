import { Money } from '../value-objects/Money';

export type EntrySide = 'DEBIT' | 'CREDIT';

export class AccountEntry {
  readonly accountId: string;
  readonly amount: Money;
  readonly side: EntrySide;
  readonly description: string;

  constructor(accountId: string, amount: Money, side: EntrySide, description: string) {
    this.accountId = accountId;
    this.amount = amount;
    this.side = side;
    this.description = description;
  }
}
