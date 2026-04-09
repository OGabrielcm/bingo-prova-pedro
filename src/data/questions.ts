export interface QuestionItem {
  letra: string;
  valor_decimal?: number;
  valor_binario?: string;
  resposta: string | number;
}

export interface Question {
  numero: number;
  tipo: "conversao_numerica" | "multipla_escolha" | "multipla_escolha_multipla";
  enunciado: string;
  itens?: QuestionItem[];
  alternativas?: Record<string, string>;
  resposta_correta?: string;
  respostas_corretas?: string[];
  explicacao?: string;
}

export const questions: Question[] = [
  {
    numero: 1,
    tipo: "conversao_numerica",
    enunciado: "Converta os números abaixo de Decimal para Binário:",
    itens: [
      { letra: "a", valor_decimal: 11, resposta: "1011" },
      { letra: "b", valor_decimal: 25, resposta: "11001" },
      { letra: "c", valor_decimal: 32, resposta: "100000" },
      { letra: "d", valor_decimal: 47, resposta: "101111" },
      { letra: "e", valor_decimal: 55, resposta: "110111" }
    ]
  },
  {
    numero: 2,
    tipo: "conversao_numerica",
    enunciado: "Converta os números abaixo de Binário para Decimal:",
    itens: [
      { letra: "a", valor_binario: "11101000", resposta: 232 },
      { letra: "b", valor_binario: "10010110", resposta: 150 },
      { letra: "c", valor_binario: "01011101", resposta: 93 },
      { letra: "d", valor_binario: "00101010", resposta: 42 },
      { letra: "e", valor_binario: "00111101", resposta: 61 }
    ]
  },
  {
    numero: 3,
    tipo: "multipla_escolha",
    enunciado: "Qual é a característica de uma WAN?",
    alternativas: {
      a: "Ela geralmente pertence e é gerenciada por uma única casa ou empresa",
      b: "Ela conecta várias redes que estão geograficamente separadas.",
      c: "Ela exige um access point sem fio para conectar os usuários à rede.",
      d: "Ela se expande por um campus ou uma cidade para permitir o compartilhamento de recursos regionais.",
      e: "Nenhuma das alternativas"
    },
    resposta_correta: "b",
    explicacao: "Redes de Longa Distância (WAN) são projetadas para interconectar dispositivos em áreas amplas, como cidades ou países."
  },
  {
    numero: 4,
    tipo: "multipla_escolha",
    enunciado: "Qual é a ordem correta das camadas do modelo TCP/IP da camada superior até a camada inferior?",
    alternativas: {
      a: "aplicação, sessão, rede, enlace de dados, física",
      b: "acesso à rede, transporte, Internet, aplicação",
      c: "aplicação, Internet, acesso à rede, transporte",
      d: "aplicação, transporte, Internet, acesso à rede",
      e: "Nenhuma das alternativas"
    },
    resposta_correta: "d",
    explicacao: "Esta é a estrutura clássica de 4 camadas do modelo TCP/IP."
  },
  {
    numero: 5,
    tipo: "multipla_escolha",
    enunciado: "Qual camada do modelo TCP/IP é responsável pelo endereçamento MAC?",
    alternativas: {
      a: "Internet",
      b: "Acesso à rede",
      c: "Aplicação",
      d: "Transporte",
      e: "Sessão"
    },
    resposta_correta: "b",
    explicacao: "O endereço físico (MAC) é tratado na camada que lida diretamente com o hardware e o enlace."
  },
  {
    numero: 6,
    tipo: "multipla_escolha_multipla",
    enunciado: "Quais as três camadas do modelo OSI que correspondem à camada de Aplicação do modelo TCP/IP? (Escolha três)",
    alternativas: {
      a: "Rede",
      b: "Apresentação",
      c: "Enlace de dados",
      d: "Aplicação",
      e: "Sessão"
    },
    respostas_corretas: ["b", "d", "e"],
    explicacao: "O modelo TCP/IP simplifica as três camadas superiores do OSI (Apresentação, Aplicação e Sessão) em uma única camada de Aplicação."
  },
  {
    numero: 7,
    tipo: "multipla_escolha",
    enunciado: "Quais são dois benefícios da utilização do modelo de camadas?",
    alternativas: {
      a: "Aumenta a velocidade de transmissão dos dados na rede.",
      b: "Facilita o desenvolvimento e a manutenção, pois cada camada tem função bem definida e independente.",
      c: "Elimina a necessidade de protocolos de comunicação.",
      d: "Permite que diferentes fabricantes desenvolvam produtos interoperáveis seguindo o mesmo padrão.",
      e: "B e D estão corretas."
    },
    resposta_correta: "e",
    explicacao: "O modelo de camadas facilita a manutenção e o desenvolvimento modular, além de garantir interoperabilidade entre produtos de diferentes fabricantes que seguem o mesmo padrão."
  },
  {
    numero: 8,
    tipo: "multipla_escolha",
    enunciado: "Qual dispositivo de rede define um domínio de difusão em cada uma de suas interfaces?",
    alternativas: {
      a: "Hub",
      b: "Bridge",
      c: "Switch",
      d: "Roteador",
      e: "Repetidor"
    },
    resposta_correta: "d",
    explicacao: "Diferente de hubs e switches, os roteadores bloqueiam pacotes de broadcast (difusão), separando as redes logicamente."
  },
  {
    numero: 9,
    tipo: "multipla_escolha",
    enunciado: "No modelo de referência OSI, qual camada é responsável pela multiplexação e splitting de conexões e pelo controle de fluxo?",
    alternativas: {
      a: "camada de rede",
      b: "camada de enlace",
      c: "camada física",
      d: "camada de sessão",
      e: "camada de transporte"
    },
    resposta_correta: "e",
    explicacao: "A camada 4 (Transporte) garante a integridade dos dados e gerencia o fluxo entre a origem e o destino."
  },
  {
    numero: 10,
    tipo: "multipla_escolha",
    enunciado: "Em qual camada do modelo OSI trabalha um roteador?",
    alternativas: {
      a: "Transporte",
      b: "Rede",
      c: "Apresentação",
      d: "Física",
      e: "NRA"
    },
    resposta_correta: "b",
    explicacao: "Roteador opera na Camada 3 (Rede)."
  },
  {
    numero: 11,
    tipo: "multipla_escolha",
    enunciado: "Em qual camada do modelo OSI trabalha um hub?",
    alternativas: {
      a: "Transporte",
      b: "Rede",
      c: "Apresentação",
      d: "Física",
      e: "NRA"
    },
    resposta_correta: "d",
    explicacao: "Hub opera na Camada 1 (Física)."
  },
  {
    numero: 12,
    tipo: "multipla_escolha",
    enunciado: "Em qual camada do modelo OSI trabalha um switch?",
    alternativas: {
      a: "Transporte",
      b: "Rede",
      c: "Enlace",
      d: "Física",
      e: "NRA"
    },
    resposta_correta: "c",
    explicacao: "Switch opera na Camada 2 (Enlace de Dados)."
  },
  {
    numero: 13,
    tipo: "multipla_escolha",
    enunciado: "Dentre os equipamentos listados, marque a opção que os organiza de acordo com a camada do modelo OSI em que eles operam: física, enlace e rede, respectivamente.",
    alternativas: {
      a: "Switch, Hub, Roteador",
      b: "Hub, Roteador, Switch",
      c: "Hub, Switch, Roteador",
      d: "Hub, Hub, Roteador",
      e: "NRA"
    },
    resposta_correta: "c",
    explicacao: "Hub (Física - camada 1), Switch (Enlace - camada 2), Roteador (Rede - camada 3)."
  },
  {
    numero: 14,
    tipo: "multipla_escolha",
    enunciado: "O modelo OSI é dividido em quantas camadas?",
    alternativas: {
      a: "5",
      b: "6",
      c: "7",
      d: "8",
      e: "NRA"
    },
    resposta_correta: "c",
    explicacao: "O modelo OSI possui 7 camadas."
  },
  {
    numero: 15,
    tipo: "multipla_escolha",
    enunciado: "Em quantas camadas os protocolos da arquitetura TCP/IP estão organizados, e é possível relacioná-las ao modelo OSI?",
    alternativas: {
      a: "3 camadas; não é possível relacionar com o OSI.",
      b: "4 camadas; sim, é possível relacionar, pois as camadas TCP/IP agrupam as camadas OSI.",
      c: "5 camadas; sim, há correspondência direta e exata entre os dois modelos.",
      d: "7 camadas; o TCP/IP e o OSI são idênticos.",
      e: "4 camadas; não é possível relacionar, pois são arquiteturas completamente diferentes."
    },
    resposta_correta: "b",
    explicacao: "O TCP/IP possui 4 camadas (Aplicação, Transporte, Internet e Acesso à Rede) que podem ser relacionadas às 7 camadas do OSI."
  },
  {
    numero: 16,
    tipo: "multipla_escolha",
    enunciado: "No diagrama de equivalência entre OSI e TCP/IP, qual camada do TCP/IP corresponde simultaneamente às camadas de Sessão, Apresentação e Aplicação do OSI?",
    alternativas: {
      a: "Acesso à rede",
      b: "Internet",
      c: "Transporte",
      d: "Aplicação",
      e: "Nenhuma camada do TCP/IP cobre essas três camadas"
    },
    resposta_correta: "d",
    explicacao: "A camada de Aplicação do TCP/IP engloba as camadas de Sessão (5), Apresentação (6) e Aplicação (7) do modelo OSI."
  },
  {
    numero: 17,
    tipo: "multipla_escolha",
    enunciado: "O que o número 100 identifica na norma 100BASE-TX?",
    alternativas: {
      a: "o número de série da norma",
      b: "o número máximo de nós de rede",
      c: "a largura de banda máxima, em Mbps",
      d: "a distância máxima do cabo em metros",
      e: "Nenhuma das alternativas"
    },
    resposta_correta: "c",
    explicacao: "O número indica a largura de banda máxima em Mbps."
  },
  {
    numero: 18,
    tipo: "multipla_escolha",
    enunciado: "Sobre os padrões Ethernet: I – Gigabit Ethernet suporta full-duplex. II – 100Base-TX define full-duplex a 100Mbps com UTP cat5. III – Todas as especificações 10 Gigabit Ethernet suportam half-duplex. Está CORRETO:",
    alternativas: {
      a: "II apenas",
      b: "I e II apenas",
      c: "I e III apenas",
      d: "II e III apenas",
      e: "I, II e III"
    },
    resposta_correta: "b",
    explicacao: "O padrão 10 Gigabit Ethernet suporta apenas full-duplex, tornando a afirmação III incorreta."
  },
  {
    numero: 19,
    tipo: "multipla_escolha",
    enunciado: "Com relação à classificação da comunicação no enlace, é correto afirmar que:",
    alternativas: {
      a: "na comunicação Simplex o enlace é utilizado apenas em um dos dois possíveis sentidos de transmissão.",
      b: "na comunicação Full-simplex o enlace é utilizado nos dois sentidos, porém apenas um por vez.",
      c: "na comunicação Full-duplex o enlace é utilizado nos dois sentidos, porém apenas um por vez.",
      d: "na comunicação Half-duplex o enlace é utilizado nos dois sentidos simultaneamente.",
      e: "na comunicação Half-simplex o enlace é utilizado nos dois sentidos simultaneamente."
    },
    resposta_correta: "a",
    explicacao: "Na comunicação Simplex o enlace é utilizado apenas em um dos dois sentidos possíveis."
  },
  {
    numero: 20,
    tipo: "multipla_escolha",
    enunciado: "O elemento concentrador que permite troca de mensagens entre várias estações simultaneamente é denominado:",
    alternativas: {
      a: "switch",
      b: "Ponte",
      c: "Repetidor",
      d: "Roteador",
      e: "hub"
    },
    resposta_correta: "a",
    explicacao: "Switches criam caminhos dedicados entre portas, permitindo que múltiplos pares de estações se comuniquem ao mesmo tempo."
  },
  {
    numero: 21,
    tipo: "multipla_escolha",
    enunciado: "A capacidade de um meio em transportar dados denomina-se:",
    alternativas: {
      a: "Throughput",
      b: "frequência",
      c: "modulação",
      d: "multiplexação",
      e: "largura de banda"
    },
    resposta_correta: "e",
    explicacao: "Largura de banda é a capacidade de um meio em transportar dados."
  },
  {
    numero: 22,
    tipo: "multipla_escolha",
    enunciado: "Qual é a principal diferença entre um hub e um switch?",
    alternativas: {
      a: "O hub encaminha os dados apenas para a porta de destino correta, enquanto o switch envia para todas as portas.",
      b: "O switch encaminha os dados apenas para a porta de destino correta usando endereços MAC, enquanto o hub replica o sinal para todas as portas.",
      c: "O hub opera na camada de rede, enquanto o switch opera na camada física.",
      d: "O switch e o hub funcionam de forma idêntica, diferindo apenas no número de portas disponíveis.",
      e: "O hub cria domínios de colisão separados para cada porta, enquanto o switch não."
    },
    resposta_correta: "b",
    explicacao: "O switch aprende os endereços MAC e encaminha o quadro somente para a porta correta. O hub é um repetidor que replica o sinal para todas as portas."
  },
  {
    numero: 23,
    tipo: "multipla_escolha",
    enunciado: "Sobre o funcionamento dos hubs podemos afirmar:",
    alternativas: {
      a: "Restauram a amplitude do sinal aumentando o alcance da rede.",
      b: "Apresentam desempenho inferior se comparado a switches.",
      c: "Podem ser conectados uns aos outros para formar redes maiores.",
      d: "São meros repetidores de sinal.",
      e: "Todas as alternativas estão corretas."
    },
    resposta_correta: "e",
    explicacao: "Todas as afirmações sobre hubs estão corretas."
  },
  {
    numero: 24,
    tipo: "multipla_escolha",
    enunciado: "A topologia de uma rede na qual vários computadores são conectados através de um ponto central é denominada:",
    alternativas: {
      a: "centralizada",
      b: "anel",
      c: "barra",
      d: "estrela",
      e: "distribuída"
    },
    resposta_correta: "d",
    explicacao: "A topologia estrela utiliza um ponto central (switch/hub) para conectar todos os dispositivos."
  },
  {
    numero: 25,
    tipo: "multipla_escolha",
    enunciado: "Quais são as principais vantagens da topologia Barramento?",
    alternativas: {
      a: "Alta tolerância a falhas e fácil isolamento de problemas.",
      b: "Baixo custo de instalação, simplicidade e uso reduzido de cabos.",
      c: "Melhor desempenho em redes grandes e alta escalabilidade.",
      d: "Facilidade de adicionar novos nós sem interromper a rede e segurança elevada.",
      e: "Necessidade de equipamento central e redundância de caminhos."
    },
    resposta_correta: "b",
    explicacao: "A topologia barramento exige apenas um cabo principal (backbone), tornando a instalação simples e de baixo custo."
  },
  {
    numero: 26,
    tipo: "multipla_escolha",
    enunciado: "Quais são as principais vantagens da topologia Estrela?",
    alternativas: {
      a: "Menor quantidade de cabos utilizados e dispensa equipamento central.",
      b: "Falha em um nó derruba toda a rede, facilitando o diagnóstico.",
      c: "Fácil isolamento de falhas, gerenciamento centralizado e a queda de um nó não afeta os demais.",
      d: "Baixíssimo custo de implantação por não precisar de switch ou hub.",
      e: "Comunicação direta entre todos os nós sem necessidade de roteamento."
    },
    resposta_correta: "c",
    explicacao: "Na topologia estrela, cada dispositivo tem seu próprio cabo até o concentrador central, facilitando o isolamento de falhas."
  },
  {
    numero: 27,
    tipo: "multipla_escolha",
    enunciado: "Quais são as principais desvantagens da topologia Barramento?",
    alternativas: {
      a: "Alto custo de implantação e necessidade de equipamento central caro.",
      b: "Falha no cabo principal derruba toda a rede e dificuldade de diagnóstico de problemas.",
      c: "Necessidade de muitos cabos e gerenciamento complexo.",
      d: "Baixa velocidade de transmissão e incompatibilidade com Ethernet.",
      e: "Cada nó precisa de dois cabos, dobrando o custo de cabeamento."
    },
    resposta_correta: "b",
    explicacao: "No barramento, todos os dispositivos compartilham um único cabo. Uma falha nesse cabo interrompe toda a comunicação."
  },
  {
    numero: 28,
    tipo: "multipla_escolha",
    enunciado: "Quais são as principais desvantagens da topologia Estrela?",
    alternativas: {
      a: "Falha em qualquer nó derruba todos os outros dispositivos da rede.",
      b: "Não é compatível com switches modernos, limitando sua adoção.",
      c: "Dependência do equipamento central: se o switch/hub falhar, toda a rede para.",
      d: "Exige que os cabos passem por todos os nós sequencialmente, dificultando a expansão.",
      e: "Possui o menor desempenho entre todas as topologias de rede."
    },
    resposta_correta: "c",
    explicacao: "O ponto central (switch ou hub) é um ponto único de falha na topologia estrela."
  },
  {
    numero: 29,
    tipo: "multipla_escolha",
    enunciado: "Qual dos cabos par trançados consegue transmitir a uma taxa de 10G?",
    alternativas: {
      a: "Cat5e",
      b: "Cat3",
      c: "Cat5",
      d: "Cat6",
      e: "Cat4"
    },
    resposta_correta: "d",
    explicacao: "O Cat6 é o primeiro padrão UTP a suportar oficialmente 10 Gbps (em distâncias reduzidas)."
  },
  {
    numero: 30,
    tipo: "multipla_escolha",
    enunciado: "A analogia da senha anunciada em sala de espera (I) e da lista passada de mão em mão (II) correspondem, respectivamente, às topologias:",
    alternativas: {
      a: "anel e estrela",
      b: "estrela e mista",
      c: "barramento e estrela",
      d: "anel e híbrida",
      e: "barramento e anel"
    },
    resposta_correta: "e",
    explicacao: "A senha anunciada para todos simultaneamente representa o barramento (broadcast). A lista passada sequencialmente de nó em nó representa o anel."
  },
  {
    numero: 31,
    tipo: "multipla_escolha",
    enunciado: "Qual é o comprimento máximo de um segmento de rede Fast Ethernet usando cabo par trançado sem blindagem?",
    alternativas: {
      a: "100m",
      b: "150m",
      c: "185m",
      d: "200m",
      e: "NRA"
    },
    resposta_correta: "a",
    explicacao: "O limite padrão para Fast Ethernet com UTP é 100 metros."
  },
  {
    numero: 32,
    tipo: "multipla_escolha",
    enunciado: "Qual é a principal diferença entre fibras multímodo e monomodo?",
    alternativas: {
      a: "A fibra monomodo transmite vários feixes de luz simultaneamente, enquanto a multímodo transmite apenas um.",
      b: "A fibra multímodo possui núcleo maior e transmite múltiplos feixes de luz, sendo usada em curtas distâncias; a monomodo tem núcleo menor e transmite um único feixe, sendo indicada para longas distâncias.",
      c: "A fibra monomodo é mais barata e fácil de instalar do que a multímodo.",
      d: "A fibra multímodo suporta maiores distâncias do que a monomodo.",
      e: "Não há diferença prática entre os dois tipos de fibra óptica."
    },
    resposta_correta: "b",
    explicacao: "A fibra multímodo tem núcleo maior (~50-62,5 µm) e permite múltiplos modos de propagação da luz, sendo usada em curtas distâncias."
  },
  {
    numero: 33,
    tipo: "multipla_escolha",
    enunciado: "Por que as tranças são importantes para o cabeamento de par trançado?",
    alternativas: {
      a: "Aumentam a resistência mecânica do cabo, evitando rupturas.",
      b: "Reduzem as interferências eletromagnéticas (EMI) e a diafonia (crosstalk) entre os pares de fios.",
      c: "Aumentam a velocidade de transmissão ao reduzir a resistência elétrica do cabo.",
      d: "Permitem que o cabo conduza sinais ópticos além de sinais elétricos.",
      e: "Facilitam a identificação visual dos pares durante a instalação."
    },
    resposta_correta: "b",
    explicacao: "O entrelaçamento (trança) dos fios cancela as interferências eletromagnéticas externas e a diafonia (crosstalk)."
  },
  {
    numero: 34,
    tipo: "multipla_escolha",
    enunciado: "Qual a distância máxima que um sinal é capaz de percorrer em um cabo coaxial?",
    alternativas: {
      a: "100m",
      b: "200m",
      c: "185m",
      d: "500m",
      e: "NRA"
    },
    resposta_correta: "d",
    explicacao: "Cabo coaxial grosso (10BASE5) suporta até 500 metros por segmento."
  },
  {
    numero: 35,
    tipo: "multipla_escolha",
    enunciado: "Qual era o tipo de cabo usado nas antigas redes Ethernet 10BASE2?",
    alternativas: {
      a: "Coaxial Fino",
      b: "Coaxial Grosso",
      c: "Par trançado",
      d: "Fibra Óptica",
      e: "NRA"
    },
    resposta_correta: "a",
    explicacao: "10BASE2 utilizava cabo coaxial fino (Thinnet), com segmentos de até 185 metros."
  },
  {
    numero: 36,
    tipo: "multipla_escolha",
    enunciado: "Qual é a principal vantagem da fibra óptica em relação aos cabos de cobre?",
    alternativas: {
      a: "Menor velocidade de transmissão",
      b: "Imunidade a interferências eletromagnéticas.",
      c: "Facilidade de instalação e manuseio.",
      d: "Apenas fibra óptica pode ser usada em redes Gigabit Ethernet.",
      e: "NRA"
    },
    resposta_correta: "b",
    explicacao: "A fibra óptica transmite dados por luz, sendo completamente imune a interferências eletromagnéticas (EMI)."
  },
  {
    numero: 37,
    tipo: "multipla_escolha",
    enunciado: "Em ambiente altamente afetado por interferências eletromagnéticas (montagem de motores de avião), qual meio de transmissão é recomendado?",
    alternativas: {
      a: "Fibra óptica",
      b: "UTP",
      c: "STP",
      d: "Coaxial",
      e: "Cat2"
    },
    resposta_correta: "a",
    explicacao: "A fibra óptica é imune a EMI por utilizar luz como meio de transmissão."
  },
  {
    numero: 38,
    tipo: "multipla_escolha",
    enunciado: "O limite de distância de transmissão recomendada para cabo UTP categoria 5e é:",
    alternativas: {
      a: "50 metros",
      b: "70 metros",
      c: "100 metros",
      d: "150 metros",
      e: "250 metros"
    },
    resposta_correta: "c",
    explicacao: "A distância máxima recomendada para UTP Cat5e é 100 metros."
  },
  {
    numero: 39,
    tipo: "multipla_escolha_multipla",
    enunciado: "Quais as duas características que descrevem a tecnologia Ethernet? (Escolha duas.)",
    alternativas: {
      a: "É suportada pelo padrão IEEE 802.3",
      b: "É suportada pelo padrão IEEE 802.5",
      c: "Geralmente usa uma média de 16 Mbps de transferência de dados.",
      d: "Utiliza uma topologia em anel.",
      e: "Utiliza o método de controle de acesso ao meio CSMA/CD"
    },
    respostas_corretas: ["a", "e"],
    explicacao: "Ethernet é definida pelo padrão IEEE 802.3 e utiliza CSMA/CD como método de controle de acesso ao meio."
  },
  {
    numero: 40,
    tipo: "multipla_escolha",
    enunciado: "Um roteador sem fio está exibindo o endereço IP 192.168.0.1. O que isso pode querer dizer?",
    alternativas: {
      a: "A função NAT não está funcionando no roteador sem fio.",
      b: "O roteador sem fio foi configurado para usar as frequências no canal 1",
      c: "O roteador sem fio ainda tem o endereço IP padrão de fábrica",
      d: "A alocação de endereços IP dinâmicos foi configurada e está funcionando corretamente",
      e: "Todas as alternativas estão corretas"
    },
    resposta_correta: "c",
    explicacao: "192.168.0.1 é o endereço IP padrão de fábrica da maioria dos roteadores domésticos."
  },
  {
    numero: 41,
    tipo: "multipla_escolha",
    enunciado: "Qual característica NÃO pode ser relacionada ao padrão IEEE 802.11?",
    alternativas: {
      a: "O campo de dados do quadro possui comprimento máximo de 2312 bytes.",
      b: "Existem quatro campos de endereço no quadro, cada um com 48 bits.",
      c: "Oferece um serviço orientado à conexão para a comunicação entre dispositivos.",
      d: "Foi criado como padrão para redes locais sem fio.",
      e: "Oferece suporte à fragmentação de quadros IEEE 802.11"
    },
    resposta_correta: "c",
    explicacao: "O IEEE 802.11 não oferece serviço orientado à conexão; ele é baseado em comunicação sem conexão."
  },
  {
    numero: 42,
    tipo: "multipla_escolha",
    enunciado: "Sobre o padrão IEEE 802.11b é correto afirmar:",
    alternativas: {
      a: "Taxa de transferência máxima de 11 Mbps",
      b: "Alcance máximo de 100m",
      c: "Frequência de operação de 2,4 GHz",
      d: "Todas as anteriores estão corretas",
      e: "N.R.A"
    },
    resposta_correta: "d",
    explicacao: "O 802.11b opera a 2,4 GHz, com taxa máxima de 11 Mbps e alcance de até 100m."
  },
  {
    numero: 43,
    tipo: "multipla_escolha",
    enunciado: "Qual mecanismo representa uma alternativa mais segura ao WEP para redes IEEE 802.11?",
    alternativas: {
      a: "WPA com algoritmo RSA",
      b: "WPA com algoritmo AES",
      c: "WPA2 com algoritmo AES",
      d: "WPA com TKIP",
      e: "WEP com AES256"
    },
    resposta_correta: "c",
    explicacao: "WPA2 com AES é o mecanismo de criptografia mais robusto entre as alternativas listadas."
  },
  {
    numero: 44,
    tipo: "multipla_escolha",
    enunciado: "Sobre redes locais sem fio: I – IEEE 802.11a/b/g podem operar em modos infraestrutura e ad hoc. II – CSMA/CD(A) é o protocolo de acesso ao meio no IEEE 802.11. III – IEEE 802.11a/b/g define três classes de quadros: dados, controle e gerenciamento. Está CORRETO:",
    alternativas: {
      a: "I apenas",
      b: "I e II apenas",
      c: "I e III apenas",
      d: "II e III apenas",
      e: "I, II e III"
    },
    resposta_correta: "c",
    explicacao: "IEEE 802.11 usa CSMA/CA (não CSMA/CD), tornando a afirmação II incorreta."
  },
  {
    numero: 45,
    tipo: "multipla_escolha",
    enunciado: "Sobre o padrão IEEE 802.11g, NÃO podemos afirmar:",
    alternativas: {
      a: "Opera na mesma faixa de frequência do padrão 802.11a",
      b: "Equipamentos 802.11g normalmente são compatíveis com 802.11b",
      c: "Taxa de transferência máxima de 54 Mbps",
      d: "Alcance de 50 a 100m",
      e: "N.R.A"
    },
    resposta_correta: "a",
    explicacao: "O 802.11g opera em 2,4 GHz, enquanto o 802.11a opera exclusivamente em 5 GHz."
  },
  {
    numero: 46,
    tipo: "multipla_escolha",
    enunciado: "Qual é a taxa de transferência máxima do padrão IEEE 802.11a?",
    alternativas: {
      a: "11 Mbps",
      b: "16 Mbps",
      c: "20 Mbps",
      d: "54 Mbps",
      e: "N.R.A"
    },
    resposta_correta: "d",
    explicacao: "O padrão 802.11a suporta até 54 Mbps operando na faixa de 5 GHz."
  },
  {
    numero: 47,
    tipo: "multipla_escolha",
    enunciado: "Uma rede formada apenas por computadores com placas de rede sem fio também é conhecida como:",
    alternativas: {
      a: "WiMax",
      b: "Bluetooth",
      c: "AD-HOC",
      d: "Access Point",
      e: "N.R.A"
    },
    resposta_correta: "c",
    explicacao: "Redes ad hoc são formadas diretamente entre dispositivos sem infraestrutura centralizada."
  },
  {
    numero: 48,
    tipo: "multipla_escolha",
    enunciado: "Qual equipamento deve ser utilizado para ligar computadores com placas de rede sem fio a uma rede cabeada?",
    alternativas: {
      a: "Hub",
      b: "Ponte",
      c: "Roteador",
      d: "Access Point",
      e: "Repetidor"
    },
    resposta_correta: "d",
    explicacao: "O Access Point é o equipamento responsável por conectar dispositivos sem fio a uma rede cabeada."
  },
  {
    numero: 49,
    tipo: "multipla_escolha",
    enunciado: "Qual dispositivo oferece conectividade sem fio aos usuários como sua função principal?",
    alternativas: {
      a: "Roteador",
      b: "Modem",
      c: "Ponto de acesso",
      d: "Switch",
      e: "Repetidor"
    },
    resposta_correta: "c",
    explicacao: "O ponto de acesso (Access Point) tem como função principal prover conectividade sem fio."
  },
  {
    numero: 50,
    tipo: "multipla_escolha_multipla",
    enunciado: "Um notebook não consegue descobrir o nome da rede sem fio do escritório. Quais são as duas causas prováveis? (Escolha duas)",
    alternativas: {
      a: "O roteador sem fio está definido para o modo misto",
      b: "A rede não suporta o protocolo sem fio em uso pelo notebook.",
      c: "O notebook deve ser configurado com o nome do grupo de trabalho do escritório.",
      d: "O notebook não recebeu um endereço IP do roteador sem fio.",
      e: "O roteador sem fio não está transmitindo o SSID."
    },
    respostas_corretas: ["b", "e"],
    explicacao: "O notebook pode usar um protocolo incompatível com a rede, ou o roteador pode estar com a transmissão do SSID desativada (rede oculta)."
  }
];
