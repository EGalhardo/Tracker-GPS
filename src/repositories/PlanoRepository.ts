import { db, Plano } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class PlanoRepository extends BaseRepository<Plano> {
  constructor() {
    // Note: Planos podem ser globais ou da empresa. Aqui focamos na empresaId.
    super(db.planos, 'planos');
  }

  async getActivePlans(empresaId: string): Promise<Plano[]> {
    return this.table
      .where({ ativo: true, empresaId })
      .filter(p => !p.deletado)
      .toArray();
  }
}

export const planoRepo = new PlanoRepository();
