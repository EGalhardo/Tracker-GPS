import { assinaturaRepo } from '../repositories/AssinaturaRepository';
import { planoRepo } from '../repositories/PlanoRepository';

export class SubscriptionService {
  async assinarPlano(planoId: string, empresaId: string) {
    const plano = await planoRepo.getById(planoId, empresaId);
    if (!plano || !plano.ativo) {
      throw new Error("Plano inválido ou indisponível.");
    }

    // Verificar se já tem assinatura ativa
    const assinaturaAtual = await assinaturaRepo.getCurrentSubscription(empresaId);
    if (assinaturaAtual) {
      // Regra: Soft delete da anterior antes de criar a nova (Upgrade/Downgrade)
      await assinaturaRepo.softDelete(assinaturaAtual.id, empresaId);
    }

    // Calcular data de expiração (30 dias padrão para mensal)
    const proximoPagamento = Date.now() + (30 * 24 * 60 * 60 * 1000);

    return await assinaturaRepo.save({
      empresaId,
      planoId,
      status: 'active',
      proximoPagamento
    }, empresaId);
  }

  async verificarStatusAssinatura(empresaId: string) {
    const assinatura = await assinaturaRepo.getCurrentSubscription(empresaId);
    if (!assinatura) return 'NO_PLAN';
    
    if (assinatura.proximoPagamento < Date.now()) {
      return 'EXPIRED';
    }

    return 'ACTIVE';
  }
}

export const subscriptionService = new SubscriptionService();
