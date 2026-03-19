import { LeadFactory } from "../factory/LeadFactory";
import { LogObserver } from "../observer/LogObserver";
import { StateFactory } from "../state/StateFactory";

export class LeadFacade {
  private leads: any[] = [];
  private observer = new LogObserver();

  // ✅ Criar lead (Factory)
  criarLead(dados: any) {
    const lead = LeadFactory.criarLead(dados);
    this.leads.push(lead);
    return lead;
  }

  // ✅ Listar leads
  listar() {
    return this.leads;
  }

  // ✅ Buscar por ID
  buscar(id: number) {
    return this.leads.find(l => l.id === id);
  }

  // ✅ Avançar negociação (State + Observer)
  avancar(id: number) {
    const lead = this.buscar(id);

    if (!lead) {
      throw new Error("Lead não encontrada");
    }

    // ❌ Não pode avançar se já finalizou
    if (lead.status.includes("finalizado")) {
      throw new Error("Lead já finalizada");
    }

    // ✅ STATE PATTERN (correto)
    const estado = StateFactory.getEstado(lead.estagio);
    estado.avancar(lead);

    // ✅ OBSERVER (log da mudança)
    this.observer.update(lead);

    return lead;
  }
}