/**
 * Relatos fornecidos pelo responsável pelo projeto.
 * `citacao` é literal. `resumo` é síntese nossa e aparece identificado como resumo.
 * As notas são por quesito; não existe nota geral confirmada.
 */
export type Depoimento = {
  autor: string
  citacao: string
  fecho?: string
  resumo: string
  notas: { comida: number; servico: number; ambiente: number }
}

export const depoimentos: Depoimento[] = [
  {
    autor: 'AneNosLugares',
    citacao: 'O ambiente é lindo e cheio de detalhes, com uma decoração cheia de personalidade.',
    fecho: 'É um lugar perfeito para uma boa conversa e para tomar um café com calma.',
    resumo: 'Conta que havia piano, elogia o atendimento atencioso, o café e as comidinhas.',
    notas: { comida: 5, servico: 5, ambiente: 5 },
  },
  {
    autor: 'José Eduardo',
    citacao: 'Uma experiência especial em Curitiba!',
    fecho: 'Um verdadeiro refúgio de charme e boa gastronomia em Curitiba.',
    resumo: 'Descreve um ambiente elegante e acolhedor, cafés, doces e salgados caprichados e atendimento cordial.',
    notas: { comida: 5, servico: 5, ambiente: 5 },
  },
  {
    autor: 'Carlos Wers',
    citacao: 'Lugar muito bonito e agradável!',
    fecho: 'É um daqueles lugares que dá vontade de voltar!',
    resumo:
      'Foi em um dia frio e chuvoso e esperou pela mesa no mezanino, que achou acolhedor. Cita o piano ao vivo, a organização, os cafés, o chai latte e os bolos.',
    notas: { comida: 4, servico: 4, ambiente: 5 },
  },
  {
    autor: 'sofia orsatto',
    citacao: 'Tudo impecável!',
    fecho: 'Um excelente local para um café ou chá da tarde com as amigas!',
    resumo:
      'Recomenda os mistos integral e normal e o expresso com leite de aveia. Achou o atendimento ótimo, o ambiente formal e chique e o preço acima da média, compatível com a qualidade.',
    notas: { comida: 5, servico: 5, ambiente: 5 },
  },
  {
    autor: 'Auagmar De souza francisqueti',
    citacao: 'O lugar é pequeno, mas super acolhedor, e bem decorado.',
    fecho: 'Eu amei!!! Vale a pena conhecer.',
    resumo: 'Destaca os bolos, o piano e a atmosfera clássica.',
    notas: { comida: 5, servico: 4, ambiente: 5 },
  },
]
