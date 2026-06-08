import { IAccountingRepository } from '../../application/ports/IAccountingRepository';
import { JournalEntry } from '../../domain/accounting/JournalEntry';
import { db } from '../db/AppDatabase';

export class DexieAccountingRepository implements IAccountingRepository {
  async addJournalEntry(entry: JournalEntry): Promise<void> {
    await db.journals.put(entry);
  }
}
