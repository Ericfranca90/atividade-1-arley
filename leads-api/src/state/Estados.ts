import { Estado } from "./Estado";

export class ContatoInicial implements Estado {
  avancar(lead: any) {
    lead.estagio = "enviou_proposta";
    lead.status = "em_negociacao";
  }
}

export class EnviouProposta implements Estado {
  avancar(lead: any) {
    lead.estagio = "aguardando_resposta";
  }
}

export class AguardandoResposta implements Estado {
  avancar(lead: any) {
    lead.estagio = "aguardando_pagamento";
  }
}

export class AguardandoPagamento implements Estado {
  avancar(lead: any) {
    lead.status = "finalizado_venda";
    lead.estagio = "finalizado";
  }
}

export class Finalizado implements Estado {
  avancar(lead: any) {
    throw new Error("Lead já finalizada");
  }
}