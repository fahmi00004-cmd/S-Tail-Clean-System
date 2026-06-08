import { AccountEntry } from './AccountEntry';

export class JournalEntry {
  readonly id: string;
  readonly date: string;
  readonly memo: string;
  readonly entries: AccountEntry[];

  constructor(id: string, memo: string, entries: AccountEntry[]) {
    if (entries.length < 2) {
      throw new Error('Journal entry must contain at least two account entries.');
    }
    const debitTotal = entries
      .filter((entry) => entry.side === 'DEBIT')
      .reduce((sum, entry) => sum + entry.amount.amount, 0);
    const creditTotal = entries
      .filter((entry) => entry.side === 'CREDIT')
      .reduce((sum, entry) => sum + entry.amount.amount, 0);
    if (Math.round(debitTotal * 100) !== Math.round(creditTotal * 100)) {
      throw new Error('Journal entry must balance debit and credit amounts.');
    }
    this.id = id;
    this.date = new Date().toISOString();
    this.memo = memo;
    this.entries = entries;
  }
}
