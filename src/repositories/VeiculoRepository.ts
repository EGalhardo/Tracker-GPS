import { db, Veiculo } from '../lib/database';
import { BaseRepository } from '../lib/baseRepository';

export class VeiculoRepository extends BaseRepository<Veiculo> {
  constructor() {
    super(db.veiculos, 'veiculos');
  }

  // Consulta específica para buscar pela placa dentro da mesma empresa
  async findByPlaca(placa: string, empresaId: string): Promise<Veiculo | undefined> {
    return this.table
      .where({ placa, empresaId })
      .filter(v => !v.deletado)
      .first();
  }

  // Filtrar veículos por status (Ex: apenas os que estão em movimento)
  async getByStatus(status: Veiculo['status'], empresaId: string): Promise<Veiculo[]> {
    return this.table
      .where({ status, empresaId })
      .filter(v => !v.deletado)
      .toArray();
  }

  // Buscar veículos de um proprietário específico
  async getByProprietario(proprietarioId: string, empresaId: string): Promise<Veiculo[]> {
    return this.table
      .where({ proprietarioId, empresaId })
      .filter(v => !v.deletado)
      .toArray();
  }
}

export const veiculoRepo = new VeiculoRepository();
