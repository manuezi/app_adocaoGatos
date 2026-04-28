import { useState, useEffect } from 'react';
import { BuscarGato } from './BuscarGato';

type Gato = {
  id: string;
  url: string;
  breeds?: {
    name: string;
    temperament: string;
  }[];
  cor?: string;
  petisco?: string;
};

export const useGatos = () => {
  const [gatoAtual, setGatoAtual] = useState<Gato | null>(null);
  const [adotados, setAdotados] = useState<Gato[]>([]);

  const buscarGato = async () => {
    const gato = await BuscarGato();
    setGatoAtual(gato);
  };

  useEffect(() => {
    buscarGato();
  }, []);

  const adotar = () => {
    if (gatoAtual) {
      setAdotados([...adotados, gatoAtual]);
      buscarGato();
    }
  };

  const pular = () => {
    buscarGato();
  };

  return {
    gatoAtual,
    adotados,
    adotar,
    pular
  };
};