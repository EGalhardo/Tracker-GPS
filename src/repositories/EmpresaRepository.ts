import { db, Empresa } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class EmpresaRepository extends BaseRepository<Empresa> {
  constructor() {
    super(db.empresas, 'empresas');
  }

  async findByNif(nif: string): Promise<Empresa | undefined> {
    return this.table
      .where('nif')
      .equals(nif)
      .filter(e => !e.deletado)
      .first();
  }
}

export const empresaRepo = new EmpresaRepository();
