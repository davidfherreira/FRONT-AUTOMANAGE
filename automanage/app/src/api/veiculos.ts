import { api } from './api';

export interface Veiculo {
  id?: string;
  modelo: string;
  ano: number;
  cor: string;
  placa: string;
  chassi: string;
  km: number;
  valorCompra: number;
  valorVenda: number;
}

// GET
export const listarVeiculos = async (): Promise<Veiculo[]> => {
  const response = await api.get('/veiculos');
  return response.data;
};

// POST
export const criarVeiculo = async (veiculo: Veiculo) => {
  const response = await api.post('/veiculos', veiculo);
  return response.data;
};

// PUT
export const atualizarVeiculo = async (id: string, veiculo: Veiculo) => {
  const response = await api.put(`/veiculos/${id}`, veiculo);
  return response.data;
};

// DELETE
export const deletarVeiculo = async (id: string) => {
  await api.delete(`/veiculos/${id}`);
};
