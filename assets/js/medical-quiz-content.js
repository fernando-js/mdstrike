import {
  medications,
  medicationSources,
} from "./medication-content.js?v=3.4.0";
import {
  obesityQuestions,
  peptideQuestions,
} from "./thematic-study-content.js?v=1.0.0";

const knee = [
  "Stanford Medicine 25 · Exame do joelho",
  "https://stanfordmedicine25.stanford.edu/the25/knee.html",
];
const tunnel = [
  "NINDS · Síndrome do túnel do carpo",
  "https://www.ninds.nih.gov/sites/default/files/migrate-documents/carpal_tunnel_syndrome_e_march_2020_508c_0.pdf",
];
const hypocalcemia = [
  "Manual MSD · Hipocalcemia",
  "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia",
];
const meningitisSigns = [
  "Thomas et al. · Acurácia dos sinais meníngeos em adultos",
  "https://pubmed.ncbi.nlm.nih.gov/12060874/",
];
const shoulder = [
  "Stanford Medicine 25 · Exame do ombro",
  "https://stanfordmedicine25.stanford.edu/the25/shoulder.html",
];
const appendicitis = [
  "Diretriz sueca · Diagnóstico e manejo da apendicite",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC11980984/",
];

const history = [
  [
    "jenner",
    "Em 1796, Edward Jenner usou material de uma lesão de varíola bovina em um experimento de imunização. Qual doença humana ele investigava?",
    "Varíola",
    ["Sarampo", "Poliomielite", "Febre amarela"],
    "Jenner estudava a prevenção da varíola. Séculos depois, campanhas com vacinação e vigilância levaram à erradicação, declarada pela OMS em 1980.",
    [
      "OMS · História da varíola",
      "https://www.who.int/emergencies/situations/smallpox",
    ],
  ],
  [
    "semmelweis",
    "Em uma maternidade de Viena, Ignaz Semmelweis buscou reduzir as mortes por febre puerperal. Qual medida ele introduziu na clínica em 1847?",
    "Desinfecção das mãos antes do atendimento",
    [
      "Vacinação contra a varíola na admissão",
      "Uso rotineiro de penicilina",
      "Triagem por radiografia",
    ],
    "Semmelweis introduziu a desinfecção das mãos com uma solução clorada. A mortalidade por febre puerperal caiu após a mudança na clínica.",
    [
      "OMS · Perspectiva histórica da higiene das mãos",
      "https://www.ncbi.nlm.nih.gov/books/NBK144018/",
    ],
  ],
  [
    "snow",
    "Em 1854, John Snow comparou a localização de casos de cólera em Londres com uma fonte de exposição. O que ele identificou na Broad Street?",
    "Uma bomba pública de água",
    [
      "Um mercado de leite",
      "Uma fábrica de tecidos",
      "Um hospital de isolamento",
    ],
    "A investigação associou os casos de cólera à água de uma bomba pública. Ela ilustra como rastrear uma exposição comum durante um surto.",
    [
      "CDC · John Snow e a bomba da Broad Street",
      "https://www.cdc.gov/mmwr/preview/mmwrhtml/mm5334a1.htm",
    ],
  ],
  [
    "rontgen",
    "Qual descoberta rendeu a Wilhelm Conrad Röntgen o Nobel de Física de 1901 e permitiu visualizar ossos sem cirurgia?",
    "Raios X",
    ["Ultrassom", "Ressonância magnética", "Radioatividade artificial"],
    "Röntgen descobriu os raios X em 1895. A descoberta deu origem à radiografia e abriu caminho para o diagnóstico por imagem.",
    [
      "Nobel Prize · Física de 1901",
      "https://www.nobelprize.org/prizes/physics/1901/summary/",
    ],
  ],
  [
    "revolta",
    "Qual vacinação obrigatória esteve no centro da Revolta da Vacina, no Rio de Janeiro em 1904?",
    "Contra a varíola",
    [
      "Contra a febre amarela",
      "Contra a peste bubônica",
      "Contra a tuberculose",
    ],
    "A vacinação obrigatória contra a varíola desencadeou protestos em meio a reformas urbanas e à insatisfação com a forma de intervenção do governo.",
    [
      "Fiocruz · Revolta da Vacina",
      "https://invivo.fiocruz.br/historia/revolta-da-vacina/",
    ],
  ],
  [
    "chagas",
    "Em 1909, em Lassance, Minas Gerais, Carlos Chagas encontrou no sangue de uma criança o parasita associado à doença que leva seu nome. Qual era?",
    "Trypanosoma cruzi",
    ["Leishmania infantum", "Plasmodium vivax", "Schistosoma mansoni"],
    "A descoberta ligou Trypanosoma cruzi à tripanossomíase americana. As pesquisas em Lassance também ajudaram a estabelecer o papel dos barbeiros na transmissão.",
    [
      "Fiocruz · Carlos Chagas e a descoberta",
      "https://chagas.fiocruz.br/historia/carlos-chagas/",
    ],
  ],
  [
    "insulina",
    "Que descoberta foi reconhecida pelo Nobel de Fisiologia ou Medicina de 1923, concedido a Frederick Banting e John Macleod?",
    "Insulina",
    ["Heparina", "Vitamina B12", "Cortisona"],
    "A descoberta da insulina envolveu a equipe de Toronto e transformou o tratamento do diabetes. Charles Best e James Collip também participaram do trabalho.",
    [
      "Nobel Prize · Palestra de Frederick Banting",
      "https://www.nobelprize.org/prizes/medicine/1923/banting/lecture/",
    ],
  ],
  [
    "einthoven",
    "Qual exame foi central para o trabalho de Willem Einthoven reconhecido pelo Nobel de Fisiologia ou Medicina de 1924?",
    "Eletrocardiograma",
    ["Eletroencefalograma", "Espirometria", "Ecocardiograma"],
    "Einthoven aprimorou o registro da atividade elétrica do coração. As derivações bipolares dos membros são associadas ao seu trabalho.",
    [
      "Nobel Prize · Medicina de 1924",
      "https://www.nobelprize.org/prizes/medicine/1924/summary/",
    ],
  ],
  [
    "penicilina",
    "O Nobel de Fisiologia ou Medicina de 1945 foi compartilhado por Alexander Fleming, Ernst Chain e Howard Florey. Qual descoberta e aplicação foram reconhecidas?",
    "Penicilina e seu efeito terapêutico",
    [
      "Vacina contra a tuberculose",
      "Insulina e seu efeito na glicemia",
      "Purificação da estreptomicina",
    ],
    "Fleming observou a inibição bacteriana pelo fungo. Chain e Florey contribuíram para transformar a observação em tratamento.",
    [
      "Nobel Prize · Medicina de 1945",
      "https://www.nobelprize.org/prizes/medicine/1945/summary/",
    ],
  ],
  [
    "sus",
    "Qual documento brasileiro de 1988 reconheceu a saúde como direito de todos e dever do Estado e estabeleceu as bases do SUS?",
    "Constituição Federal",
    [
      "Código Civil",
      "Estatuto da Criança e do Adolescente",
      "Código de Ética Médica",
    ],
    "A Constituição de 1988 estabeleceu o direito à saúde no artigo 196 e definiu as diretrizes do SUS no artigo 198. A Lei 8.080 detalhou sua organização em 1990.",
    [
      "Conselho Nacional de Saúde · Artigos 196 a 200",
      "https://www.gov.br/conselho-nacional-de-saude/pt-br/acesso-a-informacao/legislacao/outras-normativas/constituicaofederal.pdf/view",
    ],
  ],
];

const eponyms = [
  [
    "babinski",
    "Ao examinar um adulto, um estímulo plantar provoca extensão do hálux. Qual epônimo descreve essa resposta?",
    "Sinal de Babinski",
    ["Sinal de Chvostek", "Sinal de Tinel", "Sinal de Romberg"],
    "Babinski é o nome da resposta plantar extensora. No exame de adultos, ela pode sugerir alteração da via corticoespinal.",
    [
      "Manual MSD · Avaliação dos reflexos",
      "https://www.msdmanuals.com/professional/neurologic-disorders/neurologic-examination/how-to-assess-reflexes",
    ],
    "Neurologia",
    "reflexo cutâneo-plantar extensão do hálux piramidal",
  ],
  [
    "romberg",
    "Uma pessoa se mantém em pé com os pés juntos e olhos abertos, mas perde estabilidade ao fechar os olhos. Qual teste foi descrito?",
    "Teste de Romberg",
    ["Teste de Lachman", "Teste de Phalen", "Teste de McMurray"],
    "O teste de Romberg compara a estabilidade com e sem referência visual. Perda de equilíbrio ao fechar os olhos é o achado clássico de positividade.",
    [
      "Stanford Medicine 25 · Exame da marcha e equilíbrio",
      "https://stanfordmedicine25.stanford.edu/the25/gait.html",
    ],
    "Neurologia",
    "propriocepção equilíbrio olhos fechados",
  ],
  [
    "lachman",
    "Em um exame do joelho, a translação anterior da tíbia é avaliada com o joelho levemente flexionado. Qual é o nome do teste?",
    "Teste de Lachman",
    ["Teste de McMurray", "Teste de Phalen", "Teste de Romberg"],
    "O teste de Lachman avalia a integridade do ligamento cruzado anterior pela translação anterior da tíbia e a sensação do ponto final.",
    knee,
    "Ortopedia",
    "joelho LCA ligamento cruzado anterior",
  ],
  [
    "mcmurray",
    "Que manobra do joelho usa rotação e movimento de flexão e extensão para investigar lesão meniscal?",
    "Teste de McMurray",
    ["Teste de Lachman", "Teste de Romberg", "Teste de Phalen"],
    "Dor ou ressalto na interlinha durante McMurray pode sugerir lesão meniscal. O achado é interpretado com o restante do exame.",
    knee,
    "Ortopedia",
    "joelho menisco lesão meniscal",
  ],
  [
    "murphy",
    "A palpação do hipocôndrio direito provoca dor e interrompe a inspiração profunda. Qual epônimo descreve o achado?",
    "Sinal de Murphy",
    ["Sinal de Rovsing", "Sinal de Chvostek", "Sinal de Babinski"],
    "O sinal de Murphy é a interrupção inspiratória dolorosa durante a palpação da região da vesícula. É um achado associado à colecistite aguda.",
    [
      "Manual MSD · Colecistite aguda",
      "https://www.msdmanuals.com/professional/hepatic-and-biliary-disorders/gallbladder-and-bile-duct-disorders/acute-cholecystitis",
    ],
    "Abdome",
    "vesícula hipocôndrio direito subcostal",
  ],
  [
    "rovsing",
    "A palpação do quadrante inferior esquerdo do abdome desencadeia dor no quadrante inferior direito. Qual sinal foi descrito?",
    "Sinal de Rovsing",
    ["Sinal de Murphy", "Sinal de Tinel", "Sinal de Trousseau"],
    "Em Rovsing, a dor é sentida à direita ao palpar à esquerda. O achado pode aparecer na avaliação de apendicite.",
    [
      "Manual MSD · Apendicite",
      "https://www.msdmanuals.com/professional/gastrointestinal-disorders/acute-abdomen-and-surgical-gastroenterology/appendicitis",
    ],
    "Abdome",
    "apendicite fossa ilíaca quadrante inferior",
  ],
  [
    "tinel",
    "No punho, a percussão sobre o trajeto do nervo mediano reproduz formigamento nos dedos inervados por ele. Qual sinal é esse?",
    "Sinal de Tinel",
    ["Teste de Phalen", "Sinal de Chvostek", "Teste de Romberg"],
    "No túnel do carpo, Tinel descreve parestesia reproduzida pela percussão sobre o nervo mediano. Phalen provoca sintomas pela flexão sustentada do punho.",
    tunnel,
    "Ortopedia",
    "punho nervo mediano parestesia túnel do carpo",
  ],
  [
    "phalen",
    "Qual teste reproduz sintomas no território do nervo mediano com flexão sustentada dos punhos?",
    "Teste de Phalen",
    ["Sinal de Tinel", "Teste de McMurray", "Sinal de Murphy"],
    "Phalen é um teste provocativo usado no exame de suspeita de síndrome do túnel do carpo. A história clínica ajuda a interpretar o resultado.",
    tunnel,
    "Ortopedia",
    "punho nervo mediano parestesia túnel do carpo",
  ],
  [
    "chvostek",
    "A percussão sobre o nervo facial desencadeia contração dos músculos da face do mesmo lado. Qual o nome do sinal?",
    "Sinal de Chvostek",
    ["Sinal de Trousseau", "Sinal de Babinski", "Sinal de Tinel"],
    "Chvostek descreve a contração facial em resposta à percussão. Pode aparecer na hipocalcemia, mas também ocorre em pessoas com cálcio normal.",
    hypocalcemia,
    "Endocrinologia",
    "hipocalcemia tetania contração facial",
  ],
  [
    "trousseau",
    "Na avaliação de possível hipocalcemia, a insuflação de um manguito no braço provoca espasmo carpopedal. Qual sinal foi descrito?",
    "Sinal de Trousseau",
    ["Sinal de Chvostek", "Sinal de Romberg", "Sinal de Rovsing"],
    "Nesse contexto, Trousseau designa o espasmo carpopedal provocado pelo manguito. Ele é um achado de hiperexcitabilidade neuromuscular.",
    hypocalcemia,
    "Endocrinologia",
    "hipocalcemia tetania espasmo carpopedal",
  ],
  [
    "kernig",
    "Com o quadril e o joelho flexionados, a extensão passiva do joelho provoca dor ou resistência. Qual sinal meníngeo é pesquisado?",
    "Sinal de Kernig",
    ["Sinal de Brudzinski", "Sinal de Babinski", "Sinal de Chvostek"],
    "Kernig é pesquisado ao tentar estender o joelho com o quadril flexionado. Em adultos, o sinal tem baixa sensibilidade e sua ausência não afasta meningite.",
    meningitisSigns,
    "Neurologia",
    "meningite irritação meníngea",
  ],
  [
    "brudzinski",
    "Na avaliação de irritação meníngea, a flexão passiva do pescoço provoca flexão involuntária dos quadris e joelhos. Qual sinal foi observado?",
    "Sinal de Brudzinski",
    ["Sinal de Kernig", "Sinal de Trousseau", "Sinal de Babinski"],
    "No sinal cervical de Brudzinski, as pernas se flexionam quando o examinador flete o pescoço. O sinal tem baixa sensibilidade e sua ausência não afasta meningite.",
    meningitisSigns,
    "Neurologia",
    "meningite irritação meníngea flexão cervical",
  ],
  [
    "neer",
    "No exame do ombro, o examinador estabiliza a escápula e eleva passivamente o braço em flexão. Qual manobra é usada para provocar dor subacromial?",
    "Teste de Neer",
    ["Teste de Hawkins-Kennedy", "Teste de Speed", "Teste de Yergason"],
    "Neer usa a elevação passiva do braço com a escápula estabilizada. Dor nessa manobra pode sugerir origem subacromial e deve ser interpretada com o conjunto do exame.",
    shoulder,
    "Ortopedia",
    "ombro impacto conflito subacromial manguito rotador",
  ],
  [
    "hawkins-kennedy",
    "Durante a avaliação de dor no ombro, o examinador mantém ombro e cotovelo flexionados a 90° e roda o úmero internamente. Qual teste foi realizado?",
    "Teste de Hawkins-Kennedy",
    ["Teste de Neer", "Teste de Speed", "Teste de Yergason"],
    "Hawkins-Kennedy usa rotação interna passiva com ombro e cotovelo flexionados. É uma manobra provocativa para dor subacromial.",
    shoulder,
    "Ortopedia",
    "ombro impacto conflito subacromial manguito rotador",
  ],
  [
    "speed",
    "Com o cotovelo estendido e o antebraço supinado, a flexão resistida do ombro reproduz dor no sulco bicipital. Qual manobra foi usada?",
    "Teste de Speed",
    ["Teste de Yergason", "Teste de Neer", "Teste de Hawkins-Kennedy"],
    "Speed provoca carga no tendão da cabeça longa do bíceps com flexão resistida do ombro. A dor sobre o sulco bicipital é o achado pesquisado.",
    shoulder,
    "Ortopedia",
    "ombro bíceps tendinopatia sulco bicipital",
  ],
  [
    "yergason",
    "Com o cotovelo flexionado a 90°, o examinador resiste à supinação do antebraço e a dor aparece no sulco bicipital. Qual teste foi realizado?",
    "Teste de Yergason",
    ["Teste de Speed", "Teste de Neer", "Teste de Hawkins-Kennedy"],
    "Yergason usa supinação resistida com o cotovelo flexionado para avaliar sintomas relacionados ao tendão da cabeça longa do bíceps.",
    shoulder,
    "Ortopedia",
    "ombro bíceps tendinopatia sulco bicipital",
  ],
  [
    "mcburney",
    "Qual epônimo nomeia o ponto na linha entre a espinha ilíaca anterossuperior direita e o umbigo, a cerca de um terço da distância a partir da espinha ilíaca?",
    "Ponto de McBurney",
    ["Sinal de Rovsing", "Sinal de Murphy", "Sinal de Blumberg"],
    "O ponto de McBurney é uma referência anatômica na fossa ilíaca direita. Dor localizada nessa região pode ocorrer na apendicite, com variações conforme a posição do apêndice.",
    appendicitis,
    "Abdome",
    "apendicite fossa ilíaca direita quadrante inferior",
  ],
  [
    "blumberg",
    "No exame abdominal, a dor é mais intensa quando o examinador retira rapidamente a mão após a compressão. Qual epônimo descreve esse achado?",
    "Sinal de Blumberg",
    ["Sinal de Murphy", "Ponto de McBurney", "Sinal de Rovsing"],
    "Blumberg corresponde à dor à descompressão brusca. É um achado de irritação peritoneal e pode ocorrer em condições além da apendicite.",
    appendicitis,
    "Abdome",
    "rebote peritonismo irritação peritoneal apendicite",
  ],
];

const medicationQuestions = [
  [
    "medicamentos-paracetamol",
    "Uma caixa lista paracetamol como princípio ativo. Qual informação de um antigripal ajuda a identificar uma possível duplicação?",
    "A composição e os princípios ativos",
    ["O número do lote", "O tamanho da caixa", "A data de fabricação"],
    medications.paracetamol.highlights[0],
    medications.paracetamol.source,
  ],
  [
    "medicamentos-dipirona",
    "Qual reação rara destacada na bula da dipirona envolve queda acentuada de granulócitos?",
    "Agranulocitose",
    ["Trombocitose", "Policitemia", "Eosinofilia"],
    medications.dipirona.highlights[0],
    medications.dipirona.source,
  ],
  [
    "medicamentos-ibuprofeno",
    "A bula de ibuprofeno destaca risco adicional de sangramento na presença de varfarina. A que classe pertence a varfarina?",
    "Anticoagulantes",
    [
      "Antitérmicos",
      "Antibióticos betalactâmicos",
      "Inibidores da bomba de prótons",
    ],
    medications.ibuprofeno.highlights[0],
    medications.ibuprofeno.source,
  ],
  [
    "medicamentos-amoxicilina",
    "A história de hipersensibilidade a penicilinas é relevante ao conferir a bula de qual medicamento?",
    "Amoxicilina",
    ["Ibuprofeno", "Losartana potássica", "Omeprazol"],
    "A amoxicilina é uma penicilina. " + medications.amoxicilina.highlights[0],
    medications.amoxicilina.source,
  ],
  [
    "medicamentos-losartana",
    "Qual eletrólito merece atenção ao conferir na bula a associação de losartana com espironolactona?",
    "Potássio",
    ["Cloreto", "Fosfato", "Bicarbonato"],
    medications.losartana.highlights[0],
    medications.losartana.source,
  ],
  [
    "medicamentos-omeprazol",
    "A qual classe pertence o omeprazol?",
    "Inibidores da bomba de prótons",
    [
      "Antibióticos betalactâmicos",
      "Bloqueadores do receptor da angiotensina II",
      "Anti-inflamatórios não esteroidais",
    ],
    "O omeprazol reduz a secreção de ácido gástrico. " +
      medications.omeprazol.highlights[0],
    medications.omeprazol.source,
  ],
  [
    "medicamentos-duas-bulas",
    "No Bulário Eletrônico, qual versão traz informações farmacológicas em linguagem técnica para a prática clínica?",
    "Bula do profissional de saúde",
    ["Bula do paciente", "Tabela de preços da CMED", "Cadastro da empresa"],
    "A versão do profissional reúne informações técnicas. A versão do paciente apresenta orientações em linguagem mais acessível.",
    medicationSources.reading,
  ],
  [
    "medicamentos-apresentacao",
    "Um mesmo princípio ativo aparece em comprimidos e em gotas. O que conferir antes de usar uma bula como referência?",
    "Produto, forma farmacêutica e concentração",
    [
      "Apenas o nome do princípio ativo",
      "A cor da caixa e a farmácia",
      "A página em que apareceu na busca",
    ],
    "Confirme se a bula corresponde ao medicamento e à apresentação. A forma farmacêutica e a concentração ajudam a distinguir versões.",
    medicationSources.reading,
  ],
];

function asQuestions(items) {
  return items.map(
    ([id, prompt, answer, alternatives, explanation, source, topic, keywords, title]) => ({
      id,
      prompt,
      answer,
      alternatives,
      explanation,
      source,
      topic,
      title: title ?? answer,
      keywords,
    }),
  );
}

export const themes = {
  "historia-medicina": {
    name: "História da Medicina",
    description:
      "Relacione descobertas, epidemias e marcos da saúde pública ao que mudou na prática.",
    questions: asQuestions(history),
  },
  eponimos: {
    name: "Epônimos em Medicina",
    description:
      "Reconheça sinais, pontos anatômicos e manobras do exame físico e entenda como interpretar cada achado.",
    questions: asQuestions(eponyms),
    roundSize: 10,
    reference: {
      label: "Glossário",
      placeholder: "Ex. Murphy, túnel do carpo, hipocalcemia",
    },
  },
  peptideos: {
    name: "Peptídeos",
    description:
      "Relacione hormônios peptídicos à fisiologia e revise os mecanismos das terapias baseadas em incretinas.",
    questions: asQuestions(peptideQuestions),
    reference: {
      label: "Fichas de estudo",
      placeholder: "Ex. GLP-1, insulina, vasopressina",
      links: [["#maps/obesidade/consulta", "Medicina da Obesidade"]],
    },
  },
  obesidade: {
    name: "Medicina da Obesidade",
    description:
      "Pratique a avaliação de adultos, o cuidado longitudinal e o papel dos tratamentos no contexto brasileiro.",
    questions: asQuestions(obesityQuestions),
    reference: {
      label: "Fichas de estudo",
      placeholder: "Ex. IMC, apneia, cirurgia bariátrica",
      links: [
        ["#consulta/calculadoras", "Calculadoras clínicas"],
        ["#maps/peptideos/consulta", "Peptídeos"],
      ],
    },
  },
  medicamentos: {
    name: "Medicamentos e bulas",
    description:
      "Treine classes, interações e a leitura do documento de cada apresentação.",
    questions: asQuestions(medicationQuestions),
  },
};
