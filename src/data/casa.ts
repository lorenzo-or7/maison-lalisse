/**
 * Informações da casa. Tudo o que muda (contato, horários, estacionamento) fica aqui.
 * Itens a validar antes de publicar: docs/PENDENCIAS.md
 */
const endereco = {
  rua: 'Av. Silva Jardim, 1555',
  bairro: 'Centro, Curitiba/PR',
  cep: 'CEP 80250-200',
}

const busca = encodeURIComponent('Maison Lalisse, Av. Silva Jardim, 1555, Centro, Curitiba - PR, 80250-200')

export const casa = {
  nome: 'Maison Lalisse',
  endereco,
  instagram: 'https://www.instagram.com/maisonlalisse/',
  /** Transcrito como recebido. Não foi confirmado como WhatsApp. */
  telefone: '+55 41 8466-1031',
  /**
   * Preencha com o número validado, só dígitos e com DDI (ex.: '5541...').
   * Enquanto for null, os botões de contato levam ao Instagram.
   */
  whatsapp: null as string | null,
  mapa: {
    rota: `https://www.google.com/maps/dir/?api=1&destination=${busca}`,
    abrir: `https://www.google.com/maps/search/?api=1&query=${busca}`,
    embed: `https://www.google.com/maps?q=${busca}&hl=pt-BR&z=16&output=embed`,
  },
  avaliacoesGoogle: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Maison Lalisse Curitiba')}`,
  estacionamento: {
    nome: 'Estacionamento Príncipe',
    endereco: 'Av. Silva Jardim, 1517',
    consumo: 'R$ 100,00',
    cortesia: '30 minutos',
    rota: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Av. Silva Jardim, 1517, Curitiba - PR')}`,
  },
}

/** 0 = domingo. null = fechado. Minutos desde a meia-noite. */
export const horarios: { dia: string; curto: string; abre: [number, number] | null }[] = [
  { dia: 'Domingo', curto: 'dom', abre: null },
  { dia: 'Segunda', curto: 'seg', abre: null },
  { dia: 'Terça', curto: 'ter', abre: [555, 1110] },
  { dia: 'Quarta', curto: 'qua', abre: [555, 1110] },
  { dia: 'Quinta', curto: 'qui', abre: [555, 1110] },
  { dia: 'Sexta', curto: 'sex', abre: [555, 1110] },
  { dia: 'Sábado', curto: 'sáb', abre: [555, 1110] },
]

export const contato = casa.whatsapp
  ? {
      canal: 'WhatsApp',
      href: `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de informações sobre a Maison Lalisse.')}`,
      rotulo: 'Falar no WhatsApp',
    }
  : { canal: 'Instagram', href: casa.instagram, rotulo: 'Falar no Instagram' }

export const perguntas: { p: string; r: string }[] = [
  {
    p: 'Preciso reservar?',
    r: `A casa aceita reservas, e elas são recomendadas para o brunch. Escreva pelo ${contato.canal} para consultar dias e lugares. A reserva só vale depois da resposta da equipe.`,
  },
  {
    p: 'Dá para pedir para viagem ou entrega?',
    r: `Sim, além do consumo no salão. Combine a retirada ou a entrega pelo ${contato.canal}.`,
  },
  { p: 'Quais formas de pagamento são aceitas?', r: 'Cartão de crédito, cartão de débito e pagamento por aproximação (NFC).' },
  {
    p: 'Como é o acesso e o que a casa oferece?',
    r: 'A entrada é acessível a cadeirantes. Há Wi-Fi gratuito, banheiro, bar e cadeirinhas para crianças. Para outras necessidades de acesso, fale com a equipe antes da visita.',
  },
  {
    p: 'Há opções vegetarianas?',
    r: 'Sim. Se você tem alergia ou restrição alimentar, confirme os ingredientes com a equipe antes de pedir.',
  },
  { p: 'A casa abre em feriados?', r: `O horário pode mudar. Confirme pelo ${contato.canal} antes de sair de casa.` },
]
