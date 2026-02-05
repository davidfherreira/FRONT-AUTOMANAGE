import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  listarVeiculos,
  criarVeiculo,
  atualizarVeiculo,
  deletarVeiculo,
  Veiculo,
} from '../api/veiculos';

type VehicleContextData = {
  veiculos: Veiculo[];
  carregarVeiculos: () => Promise<void>;
  adicionarVeiculo: (v: Veiculo) => Promise<void>;
  editarVeiculo: (id: string, v: Veiculo) => Promise<void>;
  removerVeiculo: (id: string) => Promise<void>;
};

const VehicleContext = createContext<VehicleContextData>(
  {} as VehicleContextData
);

export function VehicleProvider({ children }: { children: React.ReactNode }) {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);

  const carregarVeiculos = async () => {
    const data = await listarVeiculos();
    setVeiculos(data);
  };

  const adicionarVeiculo = async (veiculo: Veiculo) => {
    await criarVeiculo(veiculo);
    await carregarVeiculos();
  };

  const editarVeiculo = async (id: string, veiculo: Veiculo) => {
    await atualizarVeiculo(id, veiculo);
    await carregarVeiculos();
  };

  const removerVeiculo = async (id: string) => {
    await deletarVeiculo(id);
    setVeiculos((prev) => prev.filter((v) => v.id !== id));
  };

  useEffect(() => {
    carregarVeiculos();
  }, []);

  return (
    <VehicleContext.Provider
      value={{
        veiculos,
        carregarVeiculos,
        adicionarVeiculo,
        editarVeiculo,
        removerVeiculo,
      }}
    >
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicle() {
  return useContext(VehicleContext);
}
