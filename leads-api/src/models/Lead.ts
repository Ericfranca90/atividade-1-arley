export type Origem =
  | "visita"
  | "telefone"
  | "whatsapp"
  | "instagram";

export type Status =
  | "aberto"
  | "em_negociacao"
  | "finalizado_venda"
  | "finalizado_sem_venda";

export class Lead {
  constructor(
    public id: number,
    public nome: string,
    public telefone: string,
    public origem: Origem,
    public veiculo: string,
    public status: Status,
    public estagio: string
  ) {}
}