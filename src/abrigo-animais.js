class AbrigoAnimais {

  // Estrutura de dados com as informações dos animais.
  animaisDB = {
    'Rex': { especie: 'cão', brinquedos: ['RATO', 'BOLA'] },
    'Mimi': { especie: 'gato', brinquedos: ['BOLA', 'LASER'] },
    'Fofo': { especie: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    'Zero': { especie: 'gato', brinquedos: ['RATO', 'BOLA'] },
    'Bola': { especie: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    'Bebe': { especie: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    'Loco': { especie: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
  };

  // Método principal.
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // ETAPA 1: PARSE E VALIDAÇÃO DAS ENTRADAS

    const listaAnimaisConsiderados = ordemAnimais.split(',');
    const brinquedosP1 = brinquedosPessoa1.split(',');
    const brinquedosP2 = brinquedosPessoa2.split(',');

    // Valida animais
    const nomesAnimaisValidos = Object.keys(this.animaisDB);
    const temAnimalInvalido = listaAnimaisConsiderados.some(nome => !nomesAnimaisValidos.includes(nome));
    const temAnimalDuplicado = new Set(listaAnimaisConsiderados).size !== listaAnimaisConsiderados.length;

    if (temAnimalInvalido || temAnimalDuplicado) {
      return { erro: 'Animal inválido', lista: null };
    }

    // Valida brinquedos
    const todosBrinquedosDoAbrigo = new Set(Object.values(this.animaisDB).flatMap(animal => animal.brinquedos));
    const brinquedosCandidatos = [...brinquedosP1, ...brinquedosP2];
    
    const temBrinquedoInvalido = brinquedosCandidatos.some(b => !todosBrinquedosDoAbrigo.has(b));
    const temBrinquedoP1Duplicado = new Set(brinquedosP1).size !== brinquedosP1.length;
    const temBrinquedoP2Duplicado = new Set(brinquedosP2).size !== brinquedosP2.length;
    
    if (temBrinquedoInvalido || temBrinquedoP1Duplicado || temBrinquedoP2Duplicado) {
        return { erro: 'Brinquedo inválido', lista: null };
    }
    
    // ETAPA 2: LÓGICA DE ADOÇÃO

    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;
    const resultados = {};

    for (const nomeAnimal of listaAnimaisConsiderados) {
      const animal = this.animaisDB[nomeAnimal];

      const p1PodeAdotar = this.verificaCondicoes(brinquedosP1, animal, nomeAnimal, adocoesPessoa1);
      const p2PodeAdotar = this.verificaCondicoes(brinquedosP2, animal, nomeAnimal, adocoesPessoa2);

      if (p1PodeAdotar && p2PodeAdotar) {
        resultados[nomeAnimal] = 'abrigo'; // Regra: Se ambos podem, ninguém leva.
      } else if (p1PodeAdotar) {
        resultados[nomeAnimal] = 'pessoa 1';
        adocoesPessoa1++;
      } else if (p2PodeAdotar) {
        resultados[nomeAnimal] = 'pessoa 2';
        adocoesPessoa2++;
      } else {
        resultados[nomeAnimal] = 'abrigo';
      }
    }

    // ETAPA 3: FORMATAÇÃO DA SAÍDA

    const listaFinal = Object.keys(resultados)
      .sort()
      .map(nomeAnimal => `${nomeAnimal} - ${resultados[nomeAnimal]}`);

    return { lista: listaFinal, erro: null };
  }

  /**
   * Função auxiliar para verificar se uma pessoa pode adotar um animal específico.
   * @param {string[]} brinquedosPessoa - A lista de brinquedos da pessoa.
   * @param {object} animal - O objeto do animal com seus dados.
   * @param {string} nomeAnimal - O nome do animal.
   * @param {number} adocoesAtuais - O número de animais já adotados pela pessoa.
   * @returns {boolean} - True se a pessoa pode adotar, false caso contrário.
   */
  verificaCondicoes(brinquedosPessoa, animal, nomeAnimal, adocoesAtuais) {
    // Regra: Uma pessoa não pode levar mais de três animais para casa
    if (adocoesAtuais >= 3) {
      return false;
    }

    const brinquedosDesejados = animal.brinquedos;

    // Regra especial para o Loco
    if (nomeAnimal === 'Loco') {
      const temCompanhia = adocoesAtuais > 0;
      const temTodosBrinquedos = brinquedosDesejados.every(b => brinquedosPessoa.includes(b));
      return temCompanhia && temTodosBrinquedos;
    }

    // Regra geral: O animal vai para a pessoa que mostrar todos seus brinquedos 
    // favoritos na ordem desejada, podendo intercalar.
    let indiceBrinquedoDesejado = 0;
    for (const brinquedoOferecido of brinquedosPessoa) {
      if (brinquedoOferecido === brinquedosDesejados[indiceBrinquedoDesejado]) {
        indiceBrinquedoDesejado++;
      }
      // Se já encontrar todos os brinquedos desejados:
      if (indiceBrinquedoDesejado === brinquedosDesejados.length) {
        return true;
      }
    }
    // Se o loop terminar e não encontrar todos os brinquedos na ordem, a condição não foi satisfeita.
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };