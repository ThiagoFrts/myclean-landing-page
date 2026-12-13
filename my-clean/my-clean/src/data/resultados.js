import {IMG} from './empresa.js';

// Para incluir um novo resultado, adicione um item aqui e coloque as fotos em src/assets/img.
// destaque: aparece na galeria "Todos" antes de expandir. modo: 'slider' | 'lado' | 'alt'
export const CATEGORIAS=['Todos','Sofás','Colchões','Poltronas','Cadeiras'];
export const RES=[
 {id:'sofa-marrom-retratil',cat:'Sofás',destaque:true,modo:'lado',titulo:'Sofá marrom retrátil',desc:'Após a higienização, o tom marrom ficou mais uniforme nos assentos e nos braços.',antes:IMG.retratilAntes,depois:IMG.retratilDepois,alt:'sofá marrom com os assentos estendidos'},
 {id:'colchao-ondas',cat:'Colchões',destaque:true,modo:'slider',titulo:'Colchão de casal',desc:'As manchas amareladas no centro e na lateral deram lugar ao branco original do tecido.',antes:IMG.ondasAntes,depois:IMG.ondasDepois,alt:'colchão branco com estampa de ondas'},
 {id:'sofa-azul-dois-lugares',cat:'Sofás',destaque:true,modo:'slider',titulo:'Sofá azul de dois lugares',desc:'O azul voltou a aparecer por igual nos braços, nos assentos e no encosto.',antes:IMG.azulDoisAntes,depois:IMG.azulDoisDepois,alt:'sofá azul de dois lugares com braços arredondados'},
 {id:'sofa-azul',cat:'Sofás',destaque:true,modo:'slider',titulo:'Sofá azul',desc:'Manchas e marcas de uso removidas, com o tecido de volta ao tom azul uniforme.',antes:IMG.azulAntes,depois:IMG.azulDepois,alt:'sofá azul retrátil'},
 {id:'colchao',cat:'Colchões',modo:'slider',titulo:'Colchão',desc:'Mancha visível na superfície removida, com o acolchoado de volta ao aspecto limpo.',antes:IMG.colAntes,depois:IMG.colDepois,alt:'colchão de casal'},
 {id:'poltrona-bege',cat:'Poltronas',destaque:true,modo:'slider',titulo:'Poltrona bege',desc:'Veludo com marcas no encosto e nas laterais, de volta à cor mais uniforme.',antes:IMG.poltAntes,depois:IMG.poltDepois,alt:'poltrona bege em veludo'},
 {id:'sofa-bege',cat:'Sofás',modo:'lado',titulo:'Sofá bege',desc:'As fotos foram feitas de ângulos diferentes, por isso a comparação é lado a lado.',antes:IMG.begAntes,depois:IMG.begDepois,alt:'sofá bege retrátil'},
 {id:'sofa-marrom',cat:'Sofás',modo:'slider',titulo:'Sofá marrom',desc:'Marcas de uso no assento e no encosto atenuadas, com tecido de aparência mais uniforme.',antes:IMG.marAntes,depois:IMG.marDepois,alt:'sofá marrom de dois lugares'},
 {id:'cadeiras',cat:'Cadeiras',modo:'lado',titulo:'Cadeiras',desc:'Assentos e encostos com estampa delicada, limpos sem perder o desenho do tecido.',antes:IMG.cadAntes,depois:IMG.cadDepois,alt:'par de cadeiras estofadas'},
 {id:'sofa-cinza',cat:'Sofás',modo:'slider',titulo:'Sofá cinza',desc:'Manchas e marcas de uso removidas, com o tecido de volta à aparência uniforme.',antes:IMG.sofAntes,depois:IMG.sofDepois,alt:'sofá cinza de dois lugares'}
];
