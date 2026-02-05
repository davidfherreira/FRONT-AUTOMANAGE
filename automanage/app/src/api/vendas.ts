import { api } from './api';

export const VendasService = {
  listar: () => api.get('/vendas'),
  buscarPorId: (id: string) => api.get(`/vendas/${id}`),
  criar: (data: any) => api.post('/vendas', data),
  atualizar: (id: string, data: any) =>
    api.put(`/vendas/${id}`, data),
  deletar: (id: string) =>
    api.delete(`/vendas/${id}`)
};
