export const cores = ['Branco', 'Preto', 'Cinza', 'Laranja', 'Rajado'];

export const nomesGatos = [
  'Luna', 'Mingau', 'Thor', 'Nina', 'Simba',
  'Mel', 'Oliver', 'Chico', 'Amora', 'Felix', 'Gina', 'Mia', 'Charlie', 'Loki', 'Sophia',
  'Toby', 'Lola', 'Max', 'Maggie', 'Leo', 'Cacau', 'Mimi', 'Bento', 'Lili', 'Zeca', 'Pipoca', 
  'Gato Preto', 'Frajola', 'Garfield', 'Salem', 'Whiskers', 'Sombra', 'Maluco', 'Bola de Neve', 
  'Café', 'Cookie', 'Fofinho', 'Pingo', 'Tigrão'
];

export const gerarNome = () => {
  return nomesGatos[Math.floor(Math.random() * nomesGatos.length)];
};

export const petiscos = [
  'Churu de Salmão',
  'Churu de Frango',
  'Churu de Carne',
  'Patê',
  'Petisco crocante'
];

export const pegarAleatorio = (lista: string[]) => {
  return lista[Math.floor(Math.random() * lista.length)];
};

export const buscarGatoAPI = async () => {
  const resposta = await fetch('https://api.thecatapi.com/v1/images/search?limit=1&has_breeds=1');
  const json = await resposta.json();

  return json[0];
};

export const montarGato = (gato: any) => {
  return {
    ...gato,
    cor: pegarAleatorio(cores),
    petisco: pegarAleatorio(petiscos),
  };
};