import { db, Usuario } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class UsuarioRepository extends BaseRepository<Usuario> {
  constructor() {
    super(db.usuarios, 'usuarios');
  }

  async findByEmail(email: string, empresaId: string): Promise<Usuario | undefined> {
    return this.table
      .where({ email, empresaId })
      .filter(u => !u.deletado)
      .first();
  }

  async getByRole(role: Usuario['role'], empresaId: string): Promise<Usuario[]> {
    return this.table
      .where({ role, empresaId })
      .filter(u => !u.deletado)
      .toArray();
  }

  async getPendingActivation(empresaId: string): Promise<Usuario[]> {
    return this.table
      .where({ status: 'pending', empresaId })
      .filter(u => !u.deletado)
      .toArray();
  }
}

export const usuarioRepo = new UsuarioRepository();
