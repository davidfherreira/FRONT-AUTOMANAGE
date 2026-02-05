export type Veiculo = {
  id: string;
  modelo: string;
  ano: number;
  cor: string;
  placa: string;
  chassi: string;
  valorCompra: number;
  valorVenda: number;
  km: number;
  imagem: string;
};

export type VeiculoPayload = Omit<Veiculo, 'id' | 'imagem'>;
