import { buscarGatoAPI, montarGato } from './Gatos';
import { gerarNome } from './Gatos';

export const BuscarGato = async () => {
  const gato = await buscarGatoAPI();
  const gatoCompleto = montarGato(gato);
  const nome = gerarNome();

  return { ...gatoCompleto, nome };
};