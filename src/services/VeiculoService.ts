import { veiculoRepo } from '../repositories/VeiculoRepository';
import { Veiculo } from '../lib/database';

export class VeiculoService {
  /**
   * Regra: Não permitir duplicar placa na mesma empresa.
   * Regra: Validar formato básico da placa (exemplo simplificado).
   */
  async registrarVeiculo(data: Omit<Veiculo, 'id' | 'empresaId' | 'criadoEm' | 'atualizadoEm' | 'sincronizado' | 'deletado'>, empresaId: string) {
    // 1. Validação de formato (exemplo: Mercosul ou antigo)
    if (!data.placa || data.placa.length < 7) {
      throw new Error("Placa inválida.");
    }

    // 2. Integridade: Verificar duplicidade
    const existe = await veiculoRepo.findByPlaca(data.placa, empresaId);
    if (existe) {
      throw new Error(`O veículo com a placa ${data.placa} já está registrado nesta empresa.`);
    }

    // 3. Persistência via Repository
    return await veiculoRepo.save(data, empresaId);
  }

  async atualizarStatus(veiculoId: string, status: Veiculo['status'], empresaId: string) {
    const veiculo = await veiculoRepo.getById(veiculoId, empresaId);
    if (!veiculo) throw new Error("Veículo não encontrado.");

    return await veiculoRepo.save({
      ...veiculo,
      status,
      atualizadoEm: Date.now()
    }, empresaId);
  }

  async listarFrota(empresaId: string) {
    return await veiculoRepo.getAll(empresaId);
  }
}

export const veiculoService = new VeiculoService();
