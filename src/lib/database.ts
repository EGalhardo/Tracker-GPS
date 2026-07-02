import Dexie, { Table } from 'dexie';

// Interfaces baseadas na Etapa 2
export interface BaseEntity {
  id: string; // UUID v4
  empresaId: string;
  criadoEm: number;
  atualizadoEm: number;
  sincronizado: boolean;
  deletado: boolean; // Soft delete
}

export interface Empresa extends BaseEntity {
  nome: string;
  nif: string;
  status: 'active' | 'inactive';
}

export interface Usuario extends BaseEntity {
  nome: string;
  email: string;
  role: 'ADMIN' | 'OWNER' | 'TRACKER';
  status: 'active' | 'pending' | 'inactive';
}

export interface Veiculo extends BaseEntity {
  placa: string;
  modelo: string;
  status: 'Em Movimento' | 'Estacionado' | 'Offline';
  ultimaLocalizacao?: string;
  velocidadeAtual?: string;
  bateria?: string;
  proprietarioId: string;
}

export interface Plano extends BaseEntity {
  nome: string;
  preco: number;
  periodicidade: 'mensal' | 'anual';
  funcionalidades: string[];
  cor: string;
  ativo: boolean;
}

export interface Assinatura extends BaseEntity {
  empresaId: string;
  planoId: string;
  status: 'active' | 'expired' | 'canceled';
  proximoPagamento: number;
}

export interface AuditLog extends BaseEntity {
  entidade: string;
  entidadeId: string;
  acao: 'CREATE' | 'UPDATE' | 'DELETE';
  dadosAnteriores?: string; // JSON string
  dadosNovos?: string; // JSON string
  usuarioId: string;
}

export class DriveGPSDatabase extends Dexie {
  empresas!: Table<Empresa>;
  usuarios!: Table<Usuario>;
  veiculos!: Table<Veiculo>;
  planos!: Table<Plano>;
  assinaturas!: Table<Assinatura>;
  logs!: Table<AuditLog>;

  constructor() {
    super('DriveGPS_OfflineDB');
    
    // Definição do schema com índices estratégicos
    this.version(1).stores({
      empresas: 'id, empresaId, nif, sincronizado, deletado',
      usuarios: 'id, empresaId, email, role, sincronizado, deletado',
      veiculos: 'id, empresaId, placa, proprietarioId, status, sincronizado, deletado',
      planos: 'id, empresaId, nome, ativo, sincronizado, deletado',
      assinaturas: 'id, empresaId, planoId, status, sincronizado, deletado'
    });

    // Versão 2: Adicionando tabela de logs para auditoria (Etapa 8)
    this.version(2).stores({
      logs: 'id, empresaId, entidade, entidadeId, acao, criadoEm, sincronizado'
    });
  }
}

export const db = new DriveGPSDatabase();
