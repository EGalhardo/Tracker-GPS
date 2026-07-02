import { db, Assinatura } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class AssinaturaRepository extends BaseRepository<Assinatura> {
  constructor() {
    super(db.assinaturas, 'assinaturas');
  }

  async getCurrentSubscription(empresaId: string): Promise<Assinatura | undefined> {
    return this.table
      .where({ empresaId, status: 'active' })
      .filter(a => !a.deletado)
      .first();
  }
}

export const assinaturaRepo = new AssinaturaRepository();
