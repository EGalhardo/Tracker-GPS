import { db, BaseEntity } from './database';
import { Table } from 'dexie';

export class BaseRepository<T extends BaseEntity> {
  protected table: Table<T>;
  protected entityName: string;

  constructor(table: Table<T>, entityName: string) {
    this.table = table;
    this.entityName = entityName;
  }

  protected generateUUID(): string {
    // Fallback para ambientes que não suportam crypto.randomUUID()
    if (typeof crypto !== 'undefined' && (crypto as any).randomUUID) {
      return (crypto as any).randomUUID();
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  private async logActivity(acao: 'CREATE' | 'UPDATE' | 'DELETE', entityId: string, empresaId: string, oldData?: any, newData?: any) {
    // Evitar logar a própria tabela de logs para não entrar em loop infinito
    if (this.entityName === 'logs') return;

    try {
      await db.logs.add({
        id: this.generateUUID(),
        empresaId,
        entidade: this.entityName,
        entidadeId: entityId,
        acao,
        dadosAnteriores: oldData ? JSON.stringify(oldData) : undefined,
        dadosNovos: newData ? JSON.stringify(newData) : undefined,
        usuarioId: 'SYSTEM', // Em produção, pegar o ID do usuário logado
        criadoEm: Date.now(),
        atualizadoEm: Date.now(),
        sincronizado: false,
        deletado: false
      });
    } catch (error) {
      console.error('[AuditLog Error]', error);
    }
  }

  async getAll(empresaId: string): Promise<T[]> {
    return this.table
      .where('empresaId')
      .equals(empresaId)
      .filter(item => !item.deletado)
      .toArray();
  }

  async getById(id: string, empresaId: string): Promise<T | undefined> {
    const item = await this.table.get(id);
    if (item && item.empresaId === empresaId && !item.deletado) {
      return item;
    }
    return undefined;
  }

  async save(data: Omit<T, keyof BaseEntity> & Partial<BaseEntity>, empresaId: string): Promise<string> {
    const now = Date.now();
    const id = data.id || this.generateUUID();
    const isUpdate = !!data.id;
    
    let oldData = undefined;
    if (isUpdate) {
      oldData = await this.table.get(id);
    }

    const entity = {
      ...data,
      id,
      empresaId,
      criadoEm: data.criadoEm || now,
      atualizadoEm: now,
      sincronizado: false,
      deletado: false,
    } as T;

    await this.table.put(entity);
    
    await this.logActivity(
      isUpdate ? 'UPDATE' : 'CREATE', 
      id, 
      empresaId, 
      oldData, 
      entity
    );

    return id;
  }

  async create(data: Omit<T, keyof BaseEntity>, empresaId: string): Promise<string> {
    return this.save(data as any, empresaId);
  }

  async update(id: string, data: Partial<Omit<T, keyof BaseEntity>>, empresaId: string): Promise<void> {
    const existing = await this.table.get(id);
    if (existing && existing.empresaId === empresaId) {
      await this.save({ ...existing, ...data } as any, empresaId);
    }
  }

  async delete(id: string, empresaId: string): Promise<void> {
    return this.softDelete(id, empresaId);
  }

  async softDelete(id: string, empresaId: string): Promise<void> {
    const item = await this.table.get(id);
    if (item && item.empresaId === empresaId) {
      const update = {
        deletado: true,
        sincronizado: false,
        atualizadoEm: Date.now()
      } as any;

      await this.table.update(id, update);
      await this.logActivity('DELETE', id, empresaId, item, { ...item, ...update });
    }
  }

  async getUnsynced(empresaId: string): Promise<T[]> {
    return this.table
      .where('empresaId')
      .equals(empresaId)
      .filter(item => !item.sincronizado)
      .toArray();
  }
}
