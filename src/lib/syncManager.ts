import { db, BaseEntity } from './database';
import { Table } from 'dexie';
import { getSupabase } from './supabase';

export class SyncManager {
  private static instance: SyncManager;
  private isSyncing = false;

  private constructor() {}

  public static getInstance(): SyncManager {
    if (!SyncManager.instance) {
      SyncManager.instance = new SyncManager();
    }
    return SyncManager.instance;
  }

  /**
   * Sincroniza uma tabela específica com o Supabase
   */
  async syncTable<T extends BaseEntity>(tableName: string, table: Table<T>, empresaId: string) {
    console.log(`[Sync] Sincronizando ${tableName}...`);

    // 1. PUSH: Enviar alterações locais (sincronizado = false)
    const pendingItems = await table
      .where('empresaId')
      .equals(empresaId)
      .filter(item => !item.sincronizado)
      .toArray();

    for (const item of pendingItems) {
      try {
        console.log(`[Sync Push] Enviando ${tableName}:${item.id}`);
        
        const { error } = await getSupabase()
          .from(tableName)
          .upsert({ ...item, sincronizado: true });

        if (error) throw error;

        await table.update(item.id, { sincronizado: true } as any);
      } catch (error) {
        console.error(`[Sync Push Error] ${tableName}:${item.id}`, error);
      }
    }

    // 2. PULL: Buscar atualizações do servidor
    try {
      const lastItem = await table.orderBy('atualizadoEm').reverse().first();
      const lastSync = lastItem?.atualizadoEm || 0;

      const { data: remoteData, error: pullError } = await getSupabase()
        .from(tableName)
        .select('*')
        .eq('empresaId', empresaId)
        .gt('atualizadoEm', lastSync);

      if (pullError) throw pullError;

      if (remoteData && remoteData.length > 0) {
        for (const remoteItem of remoteData) {
          const localItem = await table.get(remoteItem.id);
          
          if (!localItem) {
            await table.add(remoteItem);
          } else {
            const resolved = this.resolveConflict(localItem, remoteItem);
            await table.put(resolved);
          }
        }
        console.log(`[Sync Pull] ${remoteData.length} itens atualizados em ${tableName}`);
      }
    } catch (error) {
      console.error(`[Sync Pull Error] ${tableName}`, error);
    }
  }

  /**
   * Executa a sincronização global de todas as entidades
   */
  async syncAll(empresaId: string) {
    if (this.isSyncing) return;
    this.isSyncing = true;

    try {
      const tables = [
        { name: 'empresas', table: db.empresas as Table<any> },
        { name: 'usuarios', table: db.usuarios as Table<any> },
        { name: 'veiculos', table: db.veiculos as Table<any> },
        { name: 'planos', table: db.planos as Table<any> },
        { name: 'assinaturas', table: db.assinaturas as Table<any> }
      ];

      for (const t of tables) {
        await this.syncTable(t.name, t.table, empresaId);
      }

      console.log('[Sync] Sincronização global concluída com sucesso.');
    } catch (error) {
      console.error('[Sync Error] Falha na sincronização global', error);
    } finally {
      this.isSyncing = false;
    }
  }

  /**
   * Lógica de tratamento de conflitos
   */
  resolveConflict<T extends BaseEntity>(local: T, remote: T): T {
    // Estratégia: O que tiver o timestamp 'atualizadoEm' maior vence
    if (remote.atualizadoEm > local.atualizadoEm) {
      console.warn(`[Sync Conflict] Conflito em ${local.id}. Vencedor: Servidor`);
      return { ...remote, sincronizado: true };
    }
    
    console.warn(`[Sync Conflict] Conflito em ${local.id}. Vencedor: Local`);
    return { ...local, sincronizado: false };
  }
}

export const syncManager = SyncManager.getInstance();
