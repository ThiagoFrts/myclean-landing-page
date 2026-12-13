import {EMP,IMG} from './empresa.js';

export const SERV=[
 {n:'Sofás',d:'Limpeza profunda que devolve frescor e conforto ao centro da sala.',img:IMG.sofDepois,alt:'Sofá cinza higienizado'},
 {n:'Poltronas',d:'Cuidado em cada detalhe, das costuras aos braços.',img:IMG.poltDepois,alt:'Poltrona bege em veludo higienizada'},
 {n:'Cadeiras',d:'Estampas e tecidos delicados com atenção redobrada.',img:IMG.cadDepois,alt:'Cadeiras estofadas higienizadas'},
 {n:'Colchões',d:'Mais conforto e sensação de limpeza para o descanso.',img:IMG.colDepois,alt:'Colchão higienizado'},
 {n:'Bancos de carro',d:'Seu carro com cara de novo por dentro.'}];

export const TOP=[
 ['Ácaros e alérgenos','Os tecidos podem acumular alérgenos e micro-organismos invisíveis a olho nu, especialmente com o uso frequente.'],
 ['Poeira e resíduos','O uso diário favorece o acúmulo de poeira e pequenas partículas entre fibras e costuras.'],
 ['Manchas e odores','Resíduos do dia a dia podem comprometer a sensação de limpeza e a aparência do estofado.'],
 ['Conservação do estofado','A higienização adequada ajuda a preservar a aparência, o conforto e a durabilidade do tecido.']
];

export const PTS=Array.from({length:26},(_,i)=>({x:(i*37+11)%96,y:(i*53+7)%90,s:3+(i*7)%9,t:.25+((i*13)%10)/14,dl:(i%7)*.8}));

export const ST=[['Orçamento pelo WhatsApp','Conte quais estofados deseja higienizar e envie algumas fotos, se quiser.'],['Agendamento','Combinamos o melhor dia e horário para ir até você.'],['Higienização no local','Nossa equipe cuida dos estofados na sua casa, com atenção a cada tecido.'],['Estofados renovados','Mais limpeza, conforto e aquela sensação de novo.']];

export const TIPOS=['Sofás','Poltronas','Cadeiras','Colchões','Bancos de carro'];

export const FAQ=[['Quais regiões vocês atendem?','Atendemos Contagem, Belo Horizonte e região. Se você está um pouco mais longe, chame no WhatsApp e confirmamos.'],['O atendimento é realizado em domicílio?','Sim. Levamos a higienização até a sua casa.'],['Quanto tempo demora a higienização?','Depende do tipo e da quantidade de estofados. Informe no WhatsApp o que deseja higienizar e combinamos o tempo previsto.'],['Quanto tempo o estofado leva para secar?','O tempo varia conforme o tecido, o tipo de estofado e as condições do ambiente. Consulte a equipe pelo WhatsApp para uma orientação adequada ao seu caso.'],['Com qual frequência devo realizar a higienização?','Depende do uso, do tecido e do ambiente. Converse com a equipe para receber uma recomendação para os seus estofados.'],['Como posso solicitar um orçamento?','Pelo formulário desta página ou direto no WhatsApp '+EMP.telFmt+'. Valores e condições são confirmados com a equipe.']];

export const msgOf=m=>`Olá! Quero aproveitar a oferta de 10% de desconto na higienização de dois ou mais estofados diferentes no mesmo dia.`;
