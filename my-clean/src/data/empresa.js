const im=n=>new URL(`../assets/img/${n}.png`,import.meta.url).href;

// Dados da empresa: edite aqui
export const EMP={nome:'My Clean',tel:'5531998485230',telFmt:'(31) 99848-5230',ig:'https://www.instagram.com/mycleanlimpezadeestofados/',reg:'Contagem, Belo Horizonte e região',resp:'Yuri e Mirian Junquer'};

// Imagens: substitua os arquivos em src/assets/img (padrão: categoria-antes.png / categoria-depois.png)
export const IMG={cadAntes:im('cadeiras-antes'),cadDepois:im('cadeiras-depois'),sofAntes:im('sofa-cinza-antes'),sofDepois:im('sofa-cinza-depois'),
 retratilAntes:im('sofa-marrom-retratil-antes'),retratilDepois:im('sofa-marrom-retratil-depois'),
 azulDoisAntes:im('sofa-azul-dois-lugares-antes'),azulDoisDepois:im('sofa-azul-dois-lugares-depois'),
 ondasAntes:im('colchao-ondas-antes'),ondasDepois:im('colchao-ondas-depois'),
 poltAntes:im('poltrona-bege-antes'),poltDepois:im('poltrona-bege-depois'),azulAntes:im('sofa-azul-antes'),azulDepois:im('sofa-azul-depois'),
 colAntes:im('colchao-antes'),colDepois:im('colchao-depois'),marAntes:im('sofa-marrom-antes'),marDepois:im('sofa-marrom-depois'),begAntes:im('sofa-bege-antes'),begDepois:im('sofa-bege-depois')};

export const wa=m=>`https://wa.me/${EMP.tel}?text=${encodeURIComponent(m)}`;
