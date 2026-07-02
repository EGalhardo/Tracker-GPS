import { usuarioRepo } from '../repositories/UsuarioRepository';
import { usuarioRepo as userRepo } from '../repositories/UsuarioRepository';
import { Usuario } from '../lib/database';

export class UsuarioService {
  async ativarUsuario(id: string, empresaId: string) {
    const usuario = await userRepo.getById(id, empresaId);
    if (!usuario) throw new Error("Utilizador não encontrado.");

    if (usuario.status === 'active') {
      throw new Error("Utilizador já está ativo.");
    }

    return await userRepo.save({
      ...usuario,
      status: 'active'
    }, empresaId);
  }

  async criarContaPendente(email: string, nome: string, role: Usuario['role'], empresaId: string) {
    const existe = await userRepo.findByEmail(email, empresaId);
    if (existe) throw new Error("Este email já está registrado.");

    return await userRepo.save({
      email,
      nome,
      role,
      status: 'pending'
    }, empresaId);
  }

  async listarColaboradores(empresaId: string) {
    const users = await userRepo.getAll(empresaId);
    return users.filter(u => u.role !== 'ADMIN'); // Regra: Não listar Admins globais para o Dono
  }
}

export const usuarioService = new UsuarioService();
