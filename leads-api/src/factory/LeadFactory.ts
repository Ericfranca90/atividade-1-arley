import { Lead } from "../models/Lead";

let id = 1;

export class LeadFactory {
  static criarLead(dados: any): Lead {
    return new Lead(
      id++,
      dados.nome,
      dados.telefone,
      dados.origem,
      dados.veiculo,
      "aberto",
      "contato_inicial"
    );
  }
}