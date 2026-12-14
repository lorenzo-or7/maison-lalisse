/**
 * Cardápio transcrito das 13 imagens fornecidas (material-original/cardapio).
 * Preços em reais. Dúvidas de leitura ficam em `nota` (interna, não aparece no site)
 * e em docs/PENDENCIAS.md.
 */
export type Preco = { valor: number; volume?: string; duplo?: boolean }
export type Item = { nome: string; desc?: string; precos: Preco[]; aviso?: string; nota?: string }
export type Grupo = {
  id: string
  nome: string
  chamada: string
  observacao?: string
  foto?: { src: string; alt: string; pos?: string }
  itens: Item[]
}
export type Secao = { id: string; nome: string; alcool?: boolean; grupos: Grupo[] }

const u = (valor: number, volume?: string): Preco[] => [{ valor, volume }]
const d = (v1: number, ml1: string, v2: number, ml2: string): Preco[] => [
  { valor: v1, volume: ml1 },
  { valor: v2, volume: ml2, duplo: true },
]

export const cardapio: Secao[] = [
  {
    id: 'cafes',
    nome: 'Cafés',
    grupos: [
      {
        id: 'classicos',
        nome: 'Clássicos',
        chamada: 'Do macchiato curto ao vienense com chantilly.',
        observacao: 'Todos os preparos desta página podem ser feitos com leite vegetal, com acréscimo de R$ 2,00.',
        foto: { src: 'foto-caneca', alt: 'Caneca de porcelana pintada em azul com café coberto de chantilly, canela e raspas de chocolate' },
        itens: [
          { nome: 'Café Espresso Macchiato', desc: 'Espresso com crema do leite', precos: d(9.05, '50 ml', 19, '100 ml'), nota: 'R$ 9,05 está assim na imagem; possível erro de digitação.' },
          { nome: 'Café Latte', desc: 'Espresso, leite e crema do leite', precos: d(9.5, '60 ml', 19, '180 ml') },
          { nome: 'Café Noisette', desc: 'Espresso com pouco leite e crema do leite', precos: d(9.5, '60 ml', 19, '180 ml') },
          { nome: 'Café Latte com Chantilly', desc: 'Espresso, leite e chantilly', precos: d(11, '60 ml', 22, '180 ml') },
          { nome: 'Cappuccino Maison', desc: 'Chantilly, granulado, canela e petit four', precos: u(19, '200 ml') },
          { nome: 'Cappuccino Italiano', desc: 'Espresso, leite, crema do leite e cacau', precos: u(19, '180 ml') },
          { nome: 'Latte Machiato Pralina', desc: 'Espresso, leite cremoso e pralina', precos: u(23, '180 ml') },
          { nome: 'Café Mocha', desc: 'Com calda de chocolate Maison ou caramelo salgado', precos: u(23, '200 ml') },
          { nome: 'Café Vienense', desc: 'Espresso, leite, chocolate, leite condensado e chantilly', precos: u(26, '200 ml') },
        ],
      },
      {
        id: 'internacionais',
        nome: 'Internacionais',
        chamada: 'Espressos de seis origens, além do raro Jacu Bird.',
        foto: { src: 'foto-latte', alt: 'Leite vaporizado sendo servido em xícara de porcelana com monograma e filete azul' },
        itens: [
          { nome: 'Exótico Jacu Bird', desc: 'Espresso Jacu Bird', precos: u(35, '40 ml') },
          { nome: 'Itália', desc: 'Espresso italiano', precos: d(14, '40 ml', 28, '80 ml') },
          { nome: 'Costa Rica', desc: 'Espresso Costa Rica', precos: d(14, '40 ml', 28, '80 ml') },
          { nome: 'Guatemala', desc: 'Espresso Guatemala', precos: d(14, '40 ml', 28, '80 ml') },
          { nome: 'Etiópia', desc: 'Espresso Etiópia', precos: d(14, '40 ml', 28, '80 ml') },
          { nome: 'Colômbia', desc: 'Espresso Colômbia', precos: d(14, '40 ml', 28, '80 ml') },
          { nome: 'Índia', desc: 'Espresso Índia', precos: d(14, '40 ml', 28, '80 ml'), nota: 'Final do preço do duplo encoberto na imagem; conferir.' },
        ],
      },
      {
        id: 'filtrados',
        nome: 'Filtrados',
        chamada: 'Para além do espresso, em xícara grande.',
        itens: [
          { nome: 'Café Filtrado', precos: u(18, '350 ml') },
          { nome: 'Café Filtrado Latte', precos: u(22, '440 ml') },
        ],
      },
      {
        id: 'gelados',
        nome: 'Gelados',
        chamada: 'Cold brew, tônica, affogato e milkshake.',
        itens: [
          { nome: 'Cold Brew', desc: 'Café extraído a frio e gelo; leite e aroma opcionais', precos: u(17, '200 ml') },
          { nome: 'Orange Coffee', desc: 'Cold brew e laranja', precos: u(20, '200 ml') },
          { nome: 'Café Tônica', desc: 'Espresso, tônica, limão e gelo', precos: u(24, '200 ml') },
          { nome: 'Café Latte Gelado', desc: 'Espresso, leite e gelo', precos: u(22, '200 ml') },
          { nome: 'Café Latte Gelado Aromatizado', desc: 'Baunilha, amêndoa, avelã ou menta', precos: u(23, '200 ml') },
          { nome: 'Café Mochatella', desc: 'Espresso, leite, Nutella e chocolate', precos: u(27, '200 ml') },
          { nome: 'Milkshake', desc: 'Sorvete de creme, espresso e calda de chocolate ou geleia de framboesa', precos: u(37, '400 ml') },
          { nome: 'Cappuccino Maison Gelado', desc: 'Com frutas vermelhas, calda de chocolate ou caramelo salgado', precos: u(21, '200 ml') },
          { nome: 'Café Affogato', desc: 'Espresso, sorvete de creme e praliné', precos: u(32, '200 ml') },
          { nome: 'Café Espanhol', desc: 'Espresso com gelo', precos: u(18, '200 ml') },
        ],
      },
    ],
  },
  {
    id: 'bebidas',
    nome: 'Bebidas',
    grupos: [
      {
        id: 'chocolates',
        nome: 'Chocolates',
        chamada: 'Quentes, com chocolate belga, e um gelado.',
        foto: { src: 'foto-camadas', alt: 'Bebida quente em camadas, servida em taça de vidro com espiral de cacau sobre a espuma' },
        itens: [
          { nome: 'Chocolate Espresso', desc: 'Espresso, leite e chocolate', precos: u(24, '180 ml') },
          { nome: 'Chocolate Belga', desc: 'Leite vaporizado e chocolate belga com 31,5% de cacau', precos: u(20, '180 ml') },
          { nome: 'Chocolate com Menta', precos: u(15, '60 ml'), aviso: 'Confirme os ingredientes no atendimento', nota: 'Descrição em inglês na imagem cita Nutella, morango ou uva e chantilly, incompatível com o título.' },
          { nome: 'Chocolate “Kinder”', desc: 'Kinder, chantilly, leite e cacau belga', precos: u(35, '180 ml') },
          { nome: 'Chocolate Surpresa', desc: 'Chocolate belga, Nutella, morango ou uva e chantilly', precos: u(36, '180 ml') },
          { nome: 'Chocolate Gelato', desc: 'Chocolate gelado', precos: u(22, '200 ml') },
        ],
      },
      {
        id: 'chas',
        nome: 'Chás',
        chamada: 'Chai indiano, mate com limão e Twinings.',
        itens: [
          { nome: 'Chai', desc: 'Chá indiano com leite', precos: u(18, '180 ml') },
          { nome: 'Chai Gelado', desc: 'Chá indiano com leite gelado', precos: u(20, '180 ml') },
          { nome: 'Chá Gelado', desc: 'Chá mate batido com limão', precos: u(10, '300 ml') },
          { nome: 'Chá Quente', desc: 'Chá inglês Twinings', precos: u(8.5, '180 ml') },
        ],
      },
      {
        id: 'sucos',
        nome: 'Sucos e outras',
        chamada: 'Sucos, sodas, smoothies e águas.',
        itens: [
          { nome: 'Água', desc: 'Com ou sem gás', precos: u(6, '350 ml') },
          { nome: 'Refrigerante', precos: u(8, 'lata') },
          { nome: 'Soda Italiana', desc: 'Frutas vermelhas, maçã verde, melancia ou morango', precos: u(18, '300 ml') },
          { nome: 'Suco Integral', desc: 'Uva integral', precos: u(20, '250 ml') },
          { nome: 'Suco Laranja Árabe', desc: 'Laranja com água de rosas e romã', precos: u(20, '300 ml') },
          { nome: 'Suco Natural', desc: 'Laranja, maracujá ou morango', precos: u(13, '300 ml') },
          { nome: 'Smoothie', desc: 'Maracujá ou morango', precos: u(25, '400 ml') },
        ],
      },
    ],
  },
  {
    id: 'alcool',
    nome: 'Com álcool',
    alcool: true,
    grupos: [
      {
        id: 'alcool-quentes',
        nome: 'Cafés quentes',
        chamada: 'Café com whisky, grapa, Amarula, rum ou conhaque.',
        observacao: 'Bebidas alcoólicas. Venda proibida para menores de 18 anos.',
        itens: [
          { nome: 'Café Irish', desc: 'Café filtrado, whisky, mel e creme de leite', precos: u(38, '200 ml') },
          { nome: 'Café Grapa', desc: 'Espresso, framboesa e grapa', precos: u(40, '180 ml') },
          { nome: 'Café Amarula', desc: 'Amarula, espresso e chantilly', precos: u(40, '180 ml') },
          { nome: 'Café Caribe', desc: 'Espresso, leite, rum e Caramelo Salgado Maison', precos: u(44, '180 ml') },
          { nome: 'Choconhaque', desc: 'Chocolate com conhaque', precos: u(38, '180 ml') },
        ],
      },
      {
        id: 'alcool-gelados',
        nome: 'Cafés gelados',
        chamada: 'Caipirinha e mojito, com espresso.',
        observacao: 'Bebidas alcoólicas. Venda proibida para menores de 18 anos.',
        itens: [
          { nome: 'Caipirinha de Café', desc: 'Espresso, limão, açúcar, vodka e gelo', precos: u(30, '300 ml') },
          { nome: 'Mojito de Café', desc: 'Espresso, água com gás, limão, hortelã, rum e gelo', precos: u(34, '300 ml') },
        ],
      },
      {
        id: 'drinks',
        nome: 'Drinks',
        chamada: 'Taças, gin tônica e mimosa.',
        observacao: 'Bebidas alcoólicas. Venda proibida para menores de 18 anos.',
        itens: [
          { nome: 'Espumante', desc: 'Taça', precos: u(28, '100 ml') },
          { nome: 'Gin Tônica', desc: 'Gin, tônica, limão, especiarias e alecrim', precos: u(32, '150 ml') },
          { nome: 'Mimosa', desc: 'Espumante e suco de laranja', precos: u(42, '120 ml') },
          { nome: 'Vinho', desc: 'Taça', precos: u(38, '150 ml') },
        ],
      },
    ],
  },
  {
    id: 'salgados',
    nome: 'Salgados',
    grupos: [
      {
        id: 'salgados-todos',
        nome: 'Salgados',
        chamada: 'Para o café da manhã, o brunch ou o meio da tarde.',
        foto: { src: 'foto-croissant', alt: 'Croissant dourado recheado, servido em prato de porcelana com borda em relevo' },
        itens: [
          { nome: 'Pão de Queijo', precos: u(7, 'unidade') },
          { nome: 'Misto Quente', desc: 'Pão, presunto e queijo', precos: u(14, 'unidade') },
          { nome: 'Misto Integral', desc: 'Pão integral, peito de peru, muçarela de búfala e tomate', precos: u(19, 'unidade') },
          { nome: 'Sanduíche na Baguete', precos: u(32), aviso: 'Consulte as opções do dia' },
          { nome: 'Quiche', precos: u(17, 'unidade'), aviso: 'Consulte as opções do dia' },
          { nome: 'Folhados', desc: 'Caprese ou ratatouille', precos: u(20) },
          { nome: 'Cesta de Pães', desc: 'Três mini pães com acompanhamento', precos: u(30) },
        ],
      },
    ],
  },
  {
    id: 'doces',
    nome: 'Doces',
    grupos: [
      {
        id: 'doces-todos',
        nome: 'Doces',
        chamada: 'O balcão muda conforme o dia. Pergunte pelos doces especiais.',
        foto: { src: 'foto-brownie-calda', alt: 'Brownie com calda de chocolate em prato de porcelana' },
        itens: [
          { nome: 'Brownie', precos: u(14, 'fatia') },
          { nome: 'Brownie com Sorvete e Calda de Chocolate', precos: u(35) },
          { nome: 'Waffle', desc: 'Doce de leite e fruta especial do dia', precos: u(35) },
          { nome: 'Trufa ou Brigadeiro', precos: u(9, 'unidade') },
          { nome: 'Taça de Açaí', desc: 'Frutas especiais do dia e granola', precos: u(38, 'unidade') },
          { nome: 'Doces Especiais', precos: [], aviso: 'Consulte a disponibilidade' },
        ],
      },
    ],
  },
  {
    id: 'adicionais',
    nome: 'Adicionais',
    grupos: [
      {
        id: 'adicionais-todos',
        nome: 'Adicionais',
        chamada: 'Para acompanhar ou completar o pedido.',
        itens: [
          { nome: 'Chantilly', precos: u(4, '40 g') },
          { nome: 'Geleia', precos: u(5, '50 g') },
          { nome: 'Manteiga', precos: u(5, '50 g') },
          { nome: 'Mel', precos: u(5, '90 ml') },
          { nome: 'Leite Vegetal', desc: 'Porção; aveia ou coco', precos: u(4, '90 ml'), nota: 'Aveia/coco só aparecem em inglês na imagem. Não confundir com o acréscimo de R$ 2,00 dos clássicos.' },
          { nome: 'Leite Zero Lactose', desc: 'Porção', precos: u(4, '90 ml') },
          { nome: 'Limão', precos: u(3) },
        ],
      },
    ],
  },
]

const brl = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const preco = (v: number) => `R$ ${brl.format(v)}`
export const normalizar = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
