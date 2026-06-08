import { JournalEntry } from '../../domain/accounting/JournalEntry';

export interface IAccountingRepository {
  addJournalEntry(entry: JournalEntry): Promise<void>;
}
