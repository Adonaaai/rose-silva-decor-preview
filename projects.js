// Seleção do catálogo: a primeira imagem de cada projeto é a capa.
const projects = [
  {
    title: "Altar circular no jardim",
    folder: "casamentos/altar-circular-floral",
    images: [
      "altar-circular-vista-frontal",
      "altar-circular-vista-lateral",
      "detalhes-mesa-flores-e-luminarias",
      "mesa-decorativa-ao-ar-livre",
      "altar-floral-no-jardim",
    ],
  },
  {
    title: "Rústico floral",
    folder: "aniversarios/rustico-floral",
    images: [
      "visao-geral-mesa-floral",
      "arranjo-de-flores-rosa",
      "mesa-principal-com-bolo",
      "doces-personalizados-com-lacos",
      "arranjo-floral-e-lanternas",
      "detalhe-fibras-naturais-e-tapete",
    ],
  },
  {
    title: "Uma viagem ao espaço",
    folder: "festas-infantis/astronauta",
    images: ["cenario-espacial-com-astronauta"],
  },
  {
    title: "Recepção à beira-mar",
    folder: "casamentos/beira-mar",
    images: [
      "visao-geral-recepcao-coberta",
      "mesa-principal-com-arco-floral",
      "mesas-madeira-e-cobertura",
      "mesa-recepcao-e-cenario-floral",
    ],
  },
  {
    title: "Champanhe e vinho",
    folder: "aniversarios/champagne-e-vinho",
    images: ["cenario-baloes-champagne", "detalhe-bolo-e-doces"],
  },
  {
    title: "Fundo do mar colorido",
    folder: "festas-infantis/fundo-do-mar-colorido",
    images: ["visao-geral-cenario", "mesa-tematica-fundo-do-mar"],
  },
  {
    title: "Fibras naturais e flores brancas",
    folder: "casamentos/rustico-branco-e-verde",
    images: [
      "cenario-completo-bolo-e-flores",
      "mesa-do-bolo-com-luminarias",
      "detalhe-doces-e-flores-brancas",
      "detalhe-mesas-com-arranjos",
      "buque-no-gramado",
      "mesa-de-bolos-com-flores",
      "mesa-de-doces-variados",
      "bar-de-bebidas-rustico",
    ],
  },
  {
    title: "Festa tropical",
    folder: "aniversarios/tropical-colorido",
    images: [
      "cenario-completo-baloes",
      "bolo-laranja-com-flores",
      "cenario-lateral-baloes",
      "detalhe-mesas-e-arranjo",
    ],
  },
  {
    title: "Fachada em branco e dourado",
    folder: "eventos-comerciais/decoracao-de-fachada",
    images: ["arco-baloes-brancos-e-dourados"],
  },
  {
    title: "Jardim em verde-sálvia",
    folder: "casamentos/jardim-verde-salvia",
    images: [
      "mesa-posta-verde-salvia",
      "cadeiras-e-arranjos-brancos",
      "corredor-da-cerimonia",
      "recepcao-mesas-ao-ar-livre",
      "detalhe-lounge-e-arranjos",
      "lounge-no-gramado",
      "mesa-de-cafe",
      "bolo-com-painel-botanico",
    ],
  },
  {
    title: "Piquenique floral",
    folder: "aniversarios/pique-nique-floral",
    images: [
      "mesa-pique-nique-no-gramado",
      "detalhe-mesa-e-almofadas",
      "lembrancas-e-mesa-criativa",
      "detalhe-enfeite-personalizado",
    ],
  },
  {
    title: "Fundo do mar em tons pastel",
    folder: "festas-infantis/fundo-do-mar-pastel",
    images: ["mesa-tematica-em-tons-pasteis", "detalhe-cenario-polvos"],
  },
  {
    title: "Verde-oliva e lírios",
    folder: "casamentos/verde-oliva-e-flores-brancas",
    images: [
      "mesa-principal-vista-frontal",
      "mesa-principal-vista-lateral",
      "bolo-e-luminarias-pendentes",
      "buque-de-lirios-brancos",
      "lounge-com-moveis-naturais",
      "detalhe-enfeite-religioso",
    ],
  },
  {
    title: "20 anos em azul",
    folder: "aniversarios/20-anos-azul",
    images: [
      "mesa-do-bolo-20-anos",
      "arranjo-floral-azul-e-branco",
      "mesa-detalhes-azuis",
      "buffet-e-mesa-de-doces",
    ],
  },
  {
    title: "Festa na piscina",
    folder: "festas-infantis/pool-party",
    images: ["cenario-completo-pool-party", "detalhes-doces-e-painel"],
  },
  {
    title: "Jardim rústico",
    folder: "casamentos/rustico-iluminado",
    images: ["lounge-com-sofa-no-jardim", "detalhe-bolo-branco-floral", "detalhe-retrato-e-porta-retratos"],
  },
  {
    title: "50 anos em verde",
    folder: "aniversarios/50-anos-verde",
    images: ["cenario-baloes-verdes-e-mesas", "detalhe-mesas-e-numero-50"],
  },
  {
    title: "Dia de praia",
    folder: "festas-infantis/praia",
    images: ["cenario-tematico-praia"],
  },
  {
    title: "Cerejas e laços",
    folder: "aniversarios/cerejas",
    images: ["cenario-rosa-com-baloes", "bolo-com-cerejas-e-lacos"],
  },
  {
    title: "Arco-íris pastel",
    folder: "festas-infantis/arco-iris-pastel",
    images: ["cenario-completo-arco-iris"],
  },
  {
    title: "50 anos em rosa e dourado",
    folder: "aniversarios/50-anos-rose-gold",
    images: ["cenario-baloes-rosa-e-dourado"],
  },
  {
    title: "Dia de corrida",
    folder: "festas-infantis/corrida",
    images: ["mesa-tematica-corrida"],
  },
];
