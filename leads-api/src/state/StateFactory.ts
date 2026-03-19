import {
  ContatoInicial,
  EnviouProposta,
  AguardandoResposta,
  AguardandoPagamento,
  Finalizado
} from "./Estados";

export class StateFactory {
  static getEstado(estagio: string) {
    switch (estagio) {
      case "contato_inicial":
        return new ContatoInicial();

      case "enviou_proposta":
        return new EnviouProposta();

      case "aguardando_resposta":
        return new AguardandoResposta();

      case "aguardando_pagamento":
        return new AguardandoPagamento();

      default:
        return new Finalizado();
    }
  }
}