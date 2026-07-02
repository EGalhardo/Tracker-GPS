import { db, AuditLog } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class AuditRepository extends BaseRepository<AuditLog> {
  constructor() {
    super(db.logs, 'logs');
  }

  // Buscar logs de uma entidade específica
  async getLogsByEntidade(entidade: string, entidadeId: string, empresaId: string) {
    return this.table
      .where({ entidade, entidadeId, empresaId })
      .sortBy('criadoEm');
  }

  // Buscar logs recentes da empresa
  async getRecentLogs(empresaId: string, limit = 50) {
    return this.table
      .where('empresaId')
      .equals(empresaId)
      .reverse()
      .offset(0)
      .limit(limit)
      .toArray();
  }
}

export const auditRepo = new AuditRepository();
