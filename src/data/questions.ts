export interface QuestionItem {
  letra: string;
  valor_decimal?: number;
  valor_binario?: string;
  resposta: string | number;
}

export interface Question {
  numero: number;
  tipo: "conversao_numerica" | "multipla_escolha" | "multipla_escolha_multipla" | "dissertativa";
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
    tipo: "dissertativa",
    enunciado: "Qual a diferença entre Endereço de Rede, Endereço de Host e Endereço de Broadcast?",
    explicacao: "Endereço de Rede: identifica a rede (bits de host todos 0). Endereço de Host: identifica um dispositivo específico na rede. Endereço de Broadcast: endereço especial usado para enviar dados a todos os hosts da rede (bits de host todos 1)."
  },
  {
    numero: 2,
    tipo: "dissertativa",
    enunciado: "Quais são as classes do endereço IP?",
    explicacao: "Classe A (1-127), Classe B (128-191), Classe C (192-223), Classe D (224-239, multicast) e Classe E (240-255, experimental)."
  },
  {
    numero: 3,
    tipo: "multipla_escolha",
    enunciado: "Quantos Endereços de Hosts são possíveis ter na Classe C?",
    alternativas: {
      a: "254",
      b: "256",
      c: "128",
      d: "512",
      e: "65534"
    },
    resposta_correta: "a",
    explicacao: "Classe C usa 8 bits para host: 2^8 - 2 = 254 hosts (descontando rede e broadcast)."
  },
  {
    numero: 4,
    tipo: "multipla_escolha",
    enunciado: "Qual intervalo numérico define, no primeiro octeto, um endereço de rede classe B?",
    alternativas: {
      a: "1 – 126",
      b: "1 – 127",
      c: "128 – 190",
      d: "128 – 191",
      e: "129 – 192",
      f: "192 – 220"
    },
    resposta_correta: "d",
    explicacao: "A classe B é identificada pelos dois primeiros bits 10, cobrindo o intervalo 128 a 191 no primeiro octeto."
  },
  {
    numero: 5,
    tipo: "multipla_escolha",
    enunciado: "Qual intervalo numérico define, no primeiro octeto, um endereço de rede classe C?",
    alternativas: {
      a: "1 – 127",
      b: "129 – 192",
      c: "203 – 234",
      d: "192 – 223",
      e: "192 – 220"
    },
    resposta_correta: "d",
    explicacao: "A classe C é identificada pelos três primeiros bits 110, cobrindo o intervalo 192 a 223 no primeiro octeto."
  },
  {
    numero: 6,
    tipo: "multipla_escolha",
    enunciado: "A máscara de sub-rede de uma rede classe B na Internet é 255.255.240.0. Qual é o número máximo de hosts por sub-rede?",
    alternativas: {
      a: "4094",
      b: "2046",
      c: "1022",
      d: "510",
      e: "254"
    },
    resposta_correta: "a",
    explicacao: "255.255.240.0 = /20. Bits de host: 32-20 = 12. Hosts = 2^12 - 2 = 4094."
  },
  {
    numero: 7,
    tipo: "multipla_escolha",
    enunciado: "Na tabela de Classes de Endereço IP, qual é a letra da Classe B (128~191, R=2^14, H=2^16-2)?",
    alternativas: {
      a: "A",
      b: "B",
      c: "C",
      d: "D",
      e: "E"
    },
    resposta_correta: "b",
    explicacao: "Classe B: primeiro octeto 128~191 (bits 10xxxxxx), formato R.R.H.H, R=2^14 redes, H=2^16-2 hosts."
  },
  {
    numero: 8,
    tipo: "multipla_escolha",
    enunciado: "O endereço de broadcast da rede à qual pertence o host 10.10.10.10/255.255.255.192 é:",
    alternativas: {
      a: "10.10.10.31",
      b: "10.10.10.63",
      c: "10.10.10.127",
      d: "10.10.10.255"
    },
    resposta_correta: "b",
    explicacao: "Máscara /26 (255.255.255.192): bloco de 64. 10.10.10.10 está no bloco 10.10.10.0–10.10.10.63. Broadcast = 10.10.10.63."
  },
  {
    numero: 9,
    tipo: "dissertativa",
    enunciado: "Compare e aponte as vantagens e desvantagens na utilização do roteamento estático.",
    explicacao: "Vantagens: maior controle, sem overhead de protocolo de roteamento, mais seguro. Desvantagens: não se adapta automaticamente a falhas, difícil de escalar em redes grandes, exige configuração manual."
  },
  {
    numero: 10,
    tipo: "dissertativa",
    enunciado: "Compare e aponte as vantagens e desvantagens na utilização do roteamento dinâmico.",
    explicacao: "Vantagens: adapta-se automaticamente a mudanças na topologia, escalável, menor administração manual. Desvantagens: consome largura de banda e processamento, pode convergir lentamente, potencial vulnerabilidade a ataques."
  },
  {
    numero: 11,
    tipo: "dissertativa",
    enunciado: "Compare e aponte as diferenças entre os algoritmos de estado de enlace e de vetor de distâncias.",
    explicacao: "Vetor de distâncias (ex: RIP): cada roteador conhece apenas seus vizinhos e compartilha a tabela inteira; convergência lenta. Estado de enlace (ex: OSPF): cada roteador conhece a topologia completa da rede; convergência rápida, mas maior uso de memória/CPU."
  },
  {
    numero: 12,
    tipo: "dissertativa",
    enunciado: "Pesquise qual é o intervalo de endereços privados.",
    explicacao: "Classe A: 10.0.0.0/8 (10.0.0.0–10.255.255.255). Classe B: 172.16.0.0/12 (172.16.0.0–172.31.255.255). Classe C: 192.168.0.0/16 (192.168.0.0–192.168.255.255)."
  },
  {
    numero: 13,
    tipo: "multipla_escolha",
    enunciado: "O ____________ é um dispositivo intermediário que atua na camada de redes do modelo OSI e usa o endereço IP para encaminhar tráfego de uma rede para outras redes.",
    alternativas: {
      a: "Switch",
      b: "Hub",
      c: "Roteador",
      d: "Bridge",
      e: "Repetidor"
    },
    resposta_correta: "c",
    explicacao: "O roteador opera na Camada 3 (Rede) e encaminha pacotes com base no endereço IP."
  },
  {
    numero: 14,
    tipo: "multipla_escolha",
    enunciado: "A LAN do Depto. de Compras usa 192.168.112.64/26 e o primeiro IP livre foi reservado para o roteador. Quantos endereços IP restaram para outros hosts?",
    alternativas: {
      a: "24",
      b: "42",
      c: "61",
      d: "63",
      e: "126"
    },
    resposta_correta: "c",
    explicacao: "/26 = 64 endereços. Menos 1 (rede) - 1 (broadcast) - 1 (roteador) = 61 hosts disponíveis."
  },
  {
    numero: 15,
    tipo: "multipla_escolha",
    enunciado: "Uma interface foi configurada com IP 170.100.27.18 e máscara 255.255.240.0. A qual rede pertence esse endereço?",
    alternativas: {
      a: "170.100.255.0",
      b: "170.100.0.255",
      c: "170.100.0.0",
      d: "170.100.27.0",
      e: "170.100.16.0"
    },
    resposta_correta: "e",
    explicacao: "255.255.240.0 = /20. Terceiro octeto: 27 AND 240 = 16. Rede = 170.100.16.0."
  },
  {
    numero: 16,
    tipo: "multipla_escolha",
    enunciado: "Host com IP 180.10.37.55 e máscara 255.255.224.0. Qual é o endereço de rede e o de broadcast, respectivamente?",
    alternativas: {
      a: "180.10.32.0 e 180.10.63.255",
      b: "180.10.37.0 e 180.10.37.255",
      c: "180.10.37.64 e 180.10.37.127",
      d: "180.10.0.0 e 180.10.0.255",
      e: "180.10.31.0 e 180.10.63.255"
    },
    resposta_correta: "a",
    explicacao: "255.255.224.0 = /19. Terceiro octeto: 37 AND 224 = 32. Rede = 180.10.32.0. Broadcast = 180.10.63.255."
  },
  {
    numero: 17,
    tipo: "multipla_escolha",
    enunciado: "Um usuário imprime na impressora da mesma rede, mas não acessa a Internet. Qual é a possível causa?",
    alternativas: {
      a: "O cabo de rede conectado ao PC está com defeito.",
      b: "O endereço do gateway padrão no PC está ausente ou incorreto.",
      c: "A NIC do PC está com defeito.",
      d: "O PC tem um endereço IP incorreto.",
      e: "O PC tem uma placa de vídeo danificada."
    },
    resposta_correta: "b",
    explicacao: "Acesso local funciona sem gateway, mas para sair da rede local é necessário um gateway padrão configurado corretamente."
  },
  {
    numero: 18,
    tipo: "multipla_escolha",
    enunciado: "H1 (192.168.0.2/24, MAC 00-21-2F-7B-3C-38) fez ping para H3 (10.0.0.2/24, MAC 00-22-2F-7B-3C-74). Com tabela ARP vazia antes do ping, qual informação será inserida na tabela ARP de H1?",
    alternativas: {
      a: "IP = 10.0.0.2 e MAC = 00-21-2F-7B-3C-38",
      b: "IP = 192.168.0.1 e MAC = 00-21-2F-7B-3C-37",
      c: "IP = 10.0.0.2 e MAC = 00-22-2F-7B-3C-73",
      d: "IP = 192.168.0.2 e MAC = 00-22-2F-7B-3C-74",
      e: "IP = 10.0.0.2 e MAC = 00-22-2F-7B-3C-74"
    },
    resposta_correta: "b",
    explicacao: "H1 precisa enviar o pacote ao roteador R1 (gateway). O ARP resolve o IP do gateway (192.168.0.1) para seu MAC (00-21-2F-7B-3C-37)."
  },
  {
    numero: 19,
    tipo: "multipla_escolha_multipla",
    enunciado: "Geralmente, dois LEDs estão presentes em uma NIC. Quais são os dois usos principais desses LEDs? (Escolha duas.)",
    alternativas: {
      a: "indicar a presença de uma conexão",
      b: "exibir que a atividade de transferência de dados está presente",
      c: "indicar que a NIC esteja conectada a um grupo doméstico ou grupo de trabalho",
      d: "indicar que a NIC esteja conectada a um servidor DHCP",
      e: "exibir a interferência de outra rede sem fio ou dispositivo eletrônico próximo"
    },
    respostas_corretas: ["a", "b"],
    explicacao: "Os dois LEDs da NIC indicam: presença de conexão (link) e atividade de transferência de dados."
  },
  {
    numero: 20,
    tipo: "multipla_escolha",
    enunciado: "Um PC com IP 169.254.100.88 não acessa a Internet nem a impressora de rede. Qual é a provável causa?",
    alternativas: {
      a: "O endereço IP do gateway padrão está incorreto.",
      b: "O driver da placa de rede precisa ser atualizado.",
      c: "O roteador que conecta a rede local a outras redes está indisponível.",
      d: "O computador não consegue se comunicar com um servidor DHCP.",
      e: "O computador não consegue se comunicar com um servidor FTP."
    },
    resposta_correta: "d",
    explicacao: "169.254.x.x é um endereço APIPA, atribuído automaticamente quando o computador não consegue obter IP de um servidor DHCP."
  },
  {
    numero: 21,
    tipo: "multipla_escolha",
    enunciado: "Um computador acessa dispositivos na mesma rede, mas não em outra. Qual é a causa mais provável?",
    alternativas: {
      a: "O computador possui um endereço de gateway padrão inválido.",
      b: "O cabo não está conectado corretamente na NIC.",
      c: "O computador possui um endereço IP inválido.",
      d: "O computador possui uma máscara de subrede incorreta.",
      e: "O computador possui um endereço IP inválido de rede extranet."
    },
    resposta_correta: "a",
    explicacao: "Acesso local funciona, logo a NIC e o IP estão corretos. Para acessar outras redes é necessário um gateway padrão válido."
  },
  {
    numero: 22,
    tipo: "multipla_escolha",
    enunciado: "O endereço de broadcast da rede à qual pertence o host 10.10.10.10/255.255.255.192 é:",
    alternativas: {
      a: "10.10.10.31",
      b: "10.10.10.63",
      c: "10.10.10.127",
      d: "10.10.10.255",
      e: "10.10.10.240"
    },
    resposta_correta: "b",
    explicacao: "Máscara /26: blocos de 64. 10.10.10.10 está em 10.10.10.0–63. Broadcast = 10.10.10.63."
  },
  {
    numero: 23,
    tipo: "multipla_escolha",
    enunciado: "Dispositivos que filtram por endereço físico (I) e por endereço lógico (II) são conhecidos, respectivamente, como:",
    alternativas: {
      a: "roteador e bridge",
      b: "bridge e hub",
      c: "hub e firewall",
      d: "gateway e switch",
      e: "switch e roteador"
    },
    resposta_correta: "e",
    explicacao: "Switch filtra por endereço físico (MAC - camada 2). Roteador filtra por endereço lógico (IP - camada 3)."
  },
  {
    numero: 24,
    tipo: "multipla_escolha",
    enunciado: "Qual é o número máximo de endereços em uma rede classe C? (considerando rede e broadcast no total)",
    alternativas: {
      a: "128",
      b: "254",
      c: "255",
      d: "256",
      e: "132"
    },
    resposta_correta: "d",
    explicacao: "Classe C usa 8 bits para hosts: 2^8 = 256 endereços no total (incluindo rede e broadcast)."
  },
  {
    numero: 25,
    tipo: "dissertativa",
    enunciado: "Você compra um roteador sem fio conectado a um modem com IP dinâmico do ISP. Com 5 PCs conectados via 802.11 ao roteador, como são designados IPs aos PCs? O roteador usa NAT?",
    explicacao: "Os PCs recebem IPs privados via DHCP do próprio roteador sem fio. O roteador usa NAT (Network Address Translation) para traduzir os endereços privados internos para o único IP público fornecido pelo ISP."
  },
  {
    numero: 26,
    tipo: "dissertativa",
    enunciado: "Execute o comando ipconfig. Qual é seu endereço IP? Acesse um site de verificação de IP externo. Os endereços são os mesmos? Por quê?",
    explicacao: "O ipconfig mostra o IP privado (ex: 192.168.x.x). O site externo mostra o IP público do roteador. São diferentes porque o roteador usa NAT para compartilhar um único IP público entre todos os dispositivos da rede local."
  },
  {
    numero: 27,
    tipo: "multipla_escolha",
    enunciado: "Qual protocolo da camada de transporte permite comunicação NÃO orientada à conexão entre os hosts?",
    alternativas: {
      a: "IP",
      b: "ARP",
      c: "TCP",
      d: "UDP",
      e: "N.R.A"
    },
    resposta_correta: "d",
    explicacao: "UDP (User Datagram Protocol) é não orientado à conexão: não estabelece sessão antes de enviar dados."
  },
  {
    numero: 28,
    tipo: "multipla_escolha",
    enunciado: "Qual protocolo atua na camada de transporte e permite comunicação não orientada à conexão entre os hosts?",
    alternativas: {
      a: "IP",
      b: "ARP",
      c: "TCP",
      d: "UDP",
      e: "N.R.A"
    },
    resposta_correta: "d",
    explicacao: "UDP opera na camada de transporte sem estabelecer conexão prévia, com baixa latência e overhead reduzido."
  },
  {
    numero: 29,
    tipo: "multipla_escolha",
    enunciado: "Na tabela de protocolos TCP x UDP, qual característica pertence ao TCP (em contraste com 'Comunicação não-confiável' do UDP)?",
    alternativas: {
      a: "Comunicação confiável",
      b: "Baixa latência",
      c: "Não estabelece circuito virtual",
      d: "Comunicação não orientada à conexão",
      e: "Sem controle de fluxo"
    },
    resposta_correta: "a",
    explicacao: "TCP oferece comunicação confiável (com confirmação de entrega), ao contrário do UDP que é não-confiável."
  },
  {
    numero: 30,
    tipo: "multipla_escolha",
    enunciado: "Na tabela de protocolos TCP/IP, qual protocolo da camada de Transporte é responsável pela entrega confiável e orientada à conexão?",
    alternativas: {
      a: "UDP",
      b: "IP",
      c: "TCP",
      d: "HTTP",
      e: "SNMP"
    },
    resposta_correta: "c",
    explicacao: "TCP (Transmission Control Protocol) opera na camada de Transporte e garante entrega confiável, orientada à conexão."
  },
  {
    numero: 31,
    tipo: "multipla_escolha",
    enunciado: "Qual é uma característica do protocolo UDP?",
    alternativas: {
      a: "entrega garantida",
      b: "estabelecimento fim-a-fim antes da entrega",
      c: "correção de erros",
      d: "baixa sobrecarga (overhead)",
      e: "controle da largura de banda"
    },
    resposta_correta: "d",
    explicacao: "UDP tem baixo overhead por não estabelecer conexão nem garantir entrega. Ideal para streaming e VoIP."
  },
  {
    numero: 32,
    tipo: "multipla_escolha",
    enunciado: "Sobre a camada de transporte no modelo TCP/IP, estão corretas apenas as afirmações:",
    alternativas: {
      a: "II e III",
      b: "II e IV",
      c: "I, II e III",
      d: "I, II e IV",
      e: "II, III e IV"
    },
    resposta_correta: "c",
    explicacao: "I (implementada nos hosts finais) ✓, II (multiplexação via portas) ✓, III (entrega fim-a-fim, nem sempre com recuperação de perdas) ✓. IV está errada: fragmentação de pacotes IP é feita na camada de rede, não de transporte."
  },
  {
    numero: 33,
    tipo: "multipla_escolha",
    enunciado: "O padrão Gigabit Ethernet fornece os serviços de comunicação _____ e _____ à camada _____:",
    alternativas: {
      a: "orientado à conexão; não confiável; de rede",
      b: "orientado à conexão; não confiável; de enlace",
      c: "não orientado à conexão; confiável; física",
      d: "não orientado à conexão; não confiável; de rede",
      e: "não orientado à conexão; não confiável; de enlace"
    },
    resposta_correta: "e",
    explicacao: "Ethernet (incluindo Gigabit) opera na camada de enlace e fornece serviço não orientado à conexão e não confiável (sem confirmação de entrega)."
  },
  {
    numero: 34,
    tipo: "multipla_escolha",
    enunciado: "Qual serviço simplificaria a configuração automática de endereços IP nas estações de trabalho?",
    alternativas: {
      a: "ICMP",
      b: "DHCP",
      c: "DIPS",
      d: "APIPA",
      e: "HTTPs"
    },
    resposta_correta: "b",
    explicacao: "DHCP (Dynamic Host Configuration Protocol) atribui automaticamente endereços IP e outras configurações de rede aos clientes."
  },
  {
    numero: 35,
    tipo: "multipla_escolha",
    enunciado: "Um usuário consegue pingar o IP de um servidor web, mas não o nome de host. Qual servidor está com problema?",
    alternativas: {
      a: "o servidor DHCP",
      b: "o servidor FTP",
      c: "o servidor DNS",
      d: "o servidor HTTP",
      e: "o servidor IMAP"
    },
    resposta_correta: "c",
    explicacao: "DNS (Domain Name System) é responsável por resolver nomes de host em endereços IP. Se o ping por IP funciona mas por nome não, o DNS está com falha."
  },
  {
    numero: 36,
    tipo: "multipla_escolha",
    enunciado: "Sistema que organiza máquinas em domínios, relacionando nomes de hosts com endereços IPs:",
    alternativas: {
      a: "DNS",
      b: "NAP",
      c: "SAN",
      d: "IMAP",
      e: "DHCP"
    },
    resposta_correta: "a",
    explicacao: "DNS (Domain Name System) é o sistema hierárquico que traduz nomes de domínio (como www.exemplo.com) em endereços IP."
  },
  {
    numero: 37,
    tipo: "multipla_escolha",
    enunciado: "Sobre o protocolo DHCP, assinale a alternativa correta:",
    alternativas: {
      a: "Distribui endereços IP estáticos por tempo ilimitado, trocando apenas ao reiniciar o servidor.",
      b: "Distribui IPs estáticos baseados no número de computadores conectados.",
      c: "Distribui IPs dinâmicos em intervalos aleatórios, conhecidos como prazo de atribuição.",
      d: "Distribui IPs dinâmicos em intervalos imutáveis, conhecidos como tempo de equivalência.",
      e: "Distribui dinamicamente endereços IP por tempo limitado, conhecido como prazo de arrendamento ou concessão."
    },
    resposta_correta: "e",
    explicacao: "O DHCP aluga (lease) endereços IP dinâmicos por um período definido (prazo de concessão/arrendamento). Ao expirar, o cliente deve renovar ou receber novo IP."
  },
  // ===== UNIDADE I =====
  {
    numero: 38,
    tipo: "conversao_numerica",
    enunciado: "Converta os números abaixo de Decimal para Binário:",
    itens: [
      { letra: "a", valor_decimal: 11, resposta: "00001011" },
      { letra: "b", valor_decimal: 25, resposta: "00011001" },
      { letra: "c", valor_decimal: 32, resposta: "00100000" },
      { letra: "d", valor_decimal: 47, resposta: "00101111" },
      { letra: "e", valor_decimal: 55, resposta: "00110111" }
    ]
  },
  {
    numero: 39,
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
    numero: 40,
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
    explicacao: "WAN (Wide Area Network) conecta redes geograficamente distribuídas, como cidades ou países distintos."
  },
  {
    numero: 41,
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
    explicacao: "Modelo TCP/IP (de cima para baixo): Aplicação → Transporte → Internet → Acesso à rede."
  },
  {
    numero: 42,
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
    explicacao: "A camada de Acesso à rede (equivalente às camadas física e enlace do OSI) gerencia o endereçamento MAC."
  },
  {
    numero: 43,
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
    explicacao: "A camada de Aplicação do TCP/IP engloba as camadas de Aplicação, Apresentação e Sessão do modelo OSI."
  },
  {
    numero: 44,
    tipo: "dissertativa",
    enunciado: "Cite dois benefícios da utilização do modelo de camadas.",
    explicacao: "1) Facilita o desenvolvimento e manutenção: cada camada pode ser atualizada independentemente. 2) Interoperabilidade: diferentes fabricantes implementam camadas compatíveis seguindo padrões abertos."
  },
  {
    numero: 45,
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
    explicacao: "O roteador delimita domínios de broadcast: cada interface pertence a um domínio de difusão diferente."
  },
  {
    numero: 46,
    tipo: "multipla_escolha",
    enunciado: "No modelo OSI, qual camada é responsável pela multiplexação e splitting de conexões e pelo controle de fluxo, fazendo isolamento entre camadas superiores e a parte de transmissão da rede?",
    alternativas: {
      a: "camada de rede",
      b: "camada de enlace",
      c: "camada física",
      d: "camada de sessão",
      e: "camada de transporte"
    },
    resposta_correta: "e",
    explicacao: "A camada de Transporte (OSI) realiza multiplexação, controle de fluxo e isola as camadas superiores da transmissão."
  },
  {
    numero: 47,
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
    explicacao: "O roteador opera na camada 3 (Rede) do modelo OSI, tomando decisões com base em endereços IP."
  },
  {
    numero: 48,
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
    explicacao: "O hub opera na camada 1 (Física) do modelo OSI, simplesmente repetindo o sinal elétrico para todas as portas."
  },
  {
    numero: 49,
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
    explicacao: "O switch opera na camada 2 (Enlace de Dados) do modelo OSI, encaminhando quadros com base em endereços MAC."
  },
  {
    numero: 50,
    tipo: "multipla_escolha",
    enunciado: "Dentre os equipamentos listados abaixo, marque a opção que os organiza de acordo com a camada do modelo OSI em que eles operam: física, enlace e rede, respectivamente.",
    alternativas: {
      a: "Switch, Hub, Roteador",
      b: "Hub, Roteador, Switch",
      c: "Hub, Switch, Roteador",
      d: "Hub, Hub, Roteador",
      e: "NRA"
    },
    resposta_correta: "c",
    explicacao: "Física: Hub | Enlace: Switch | Rede: Roteador."
  },
  {
    numero: 51,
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
    explicacao: "O modelo OSI possui 7 camadas: Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação."
  },
  {
    numero: 52,
    tipo: "dissertativa",
    enunciado: "É possível relacionar as 'camadas' da arquitetura TCP/IP com o modelo OSI? Em quantas 'camadas' os protocolos da arquitetura TCP/IP estão organizados?",
    explicacao: "Sim, é possível. O TCP/IP possui 4 camadas: Acesso à rede (≈ Física + Enlace do OSI), Internet (≈ Rede), Transporte e Aplicação (≈ Sessão + Apresentação + Aplicação do OSI)."
  },
  {
    numero: 53,
    tipo: "dissertativa",
    enunciado: "Faça um diagrama de equivalência entre as duas Arquiteturas (OSI e TCP/IP).",
    explicacao: "OSI → TCP/IP: [Aplicação + Apresentação + Sessão] → Aplicação | [Transporte] → Transporte | [Rede] → Internet | [Enlace + Física] → Acesso à rede."
  },
  {
    numero: 54,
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
    explicacao: "Na nomenclatura XBase-Y: X é a velocidade em Mbps. 100BASE-TX = 100 Mbps usando par trançado."
  },
  {
    numero: 55,
    tipo: "multipla_escolha",
    enunciado: "Sobre os padrões de redes locais baseados em Ethernet, avalie: I – Gigabit Ethernet suporta full-duplex. II – 100Base-TX define full-duplex a 100Mbps com UTP cat 5. III – Todas especificações do 10 Gigabit Ethernet suportam half-duplex. Está CORRETO:",
    alternativas: {
      a: "II apenas",
      b: "I e II apenas",
      c: "I e III apenas",
      d: "II e III apenas",
      e: "I, II e III"
    },
    resposta_correta: "b",
    explicacao: "I e II são corretas. III é falsa: o 10 Gigabit Ethernet opera apenas em full-duplex, não suporta half-duplex."
  },
  {
    numero: 56,
    tipo: "multipla_escolha",
    enunciado: "Com relação à classificação da comunicação no enlace, é correto afirmar que:",
    alternativas: {
      a: "na comunicação Simplex o enlace é utilizado apenas em um dos dois possíveis sentidos de transmissão.",
      b: "na comunicação Full-simplex o enlace é utilizado nos dois possíveis sentidos, porém apenas um por vez.",
      c: "na comunicação Full-duplex o enlace é utilizado nos dois possíveis sentidos, porém apenas um por vez.",
      d: "na comunicação Half-duplex o enlace é utilizado nos dois sentidos simultaneamente, metade da banda para cada.",
      e: "na comunicação Half-simplex o enlace é utilizado nos dois sentidos simultaneamente, metade da banda para cada."
    },
    resposta_correta: "a",
    explicacao: "Simplex: apenas um sentido. Half-duplex: dois sentidos, um por vez. Full-duplex: dois sentidos simultaneamente."
  },
  {
    numero: 57,
    tipo: "multipla_escolha",
    enunciado: "Qual elemento concentrador permite que duas estações obtenham taxas efetivas de transmissão bem maiores do que quando a taxa é compartilhada entre todas as estações?",
    alternativas: {
      a: "switch",
      b: "Ponte",
      c: "Repetidor",
      d: "Roteador",
      e: "hub"
    },
    resposta_correta: "a",
    explicacao: "O switch cria domínios de colisão separados por porta, permitindo comunicação simultânea entre pares de estações."
  },
  {
    numero: 58,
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
    explicacao: "Largura de banda (bandwidth) é a capacidade máxima de um meio em transportar dados, medida em bps."
  },
  {
    numero: 59,
    tipo: "dissertativa",
    enunciado: "Qual é a principal diferença entre um hub e um switch?",
    explicacao: "Hub: opera na camada física, repete o sinal para todas as portas (domínio de colisão único). Switch: opera na camada de enlace, encaminha quadros apenas para a porta de destino com base no endereço MAC (domínio de colisão por porta)."
  },
  {
    numero: 60,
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
    explicacao: "Todas as afirmações sobre hubs estão corretas: regeneram sinal, têm desempenho inferior ao switch, podem ser cascateados e são repetidores."
  },
  {
    numero: 61,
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
    explicacao: "Topologia estrela: todos os dispositivos se conectam a um ponto central (switch ou hub)."
  },
  {
    numero: 62,
    tipo: "dissertativa",
    enunciado: "Quais são as principais vantagens da topologia Barramento?",
    explicacao: "Vantagens: baixo custo de implementação (menos cabo), simples de instalar, fácil de expandir adicionando novos dispositivos ao cabo."
  },
  {
    numero: 63,
    tipo: "dissertativa",
    enunciado: "Quais são as principais vantagens da topologia Estrela?",
    explicacao: "Vantagens: falha em um nó não afeta os demais, fácil de gerenciar e diagnosticar falhas, simples de adicionar ou remover dispositivos."
  },
  {
    numero: 64,
    tipo: "dissertativa",
    enunciado: "Quais são as principais desvantagens da topologia Barramento?",
    explicacao: "Desvantagens: falha no cabo central derruba toda a rede, difícil de diagnosticar problemas, desempenho degrada com muitos dispositivos (colisões)."
  },
  {
    numero: 65,
    tipo: "dissertativa",
    enunciado: "Quais são as principais desvantagens da topologia Estrela?",
    explicacao: "Desvantagens: falha no ponto central (switch/hub) derruba toda a rede, maior custo de cabeamento e necessidade de equipamento central."
  },
  {
    numero: 66,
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
    explicacao: "Cat6 suporta até 10 Gbps em distâncias de até 55 metros. Cat5e suporta apenas 1 Gbps."
  },
  {
    numero: 67,
    tipo: "multipla_escolha",
    enunciado: "Em relação à topologia de redes: I. Numa sala de espera, a senha é anunciada e todos escutam, mas só o portador responde. II. Numa sala de reunião, a lista de presença é passada de mão em mão. Esses casos correspondem, respectivamente, às topologias:",
    alternativas: {
      a: "anel e estrela.",
      b: "estrela e mista.",
      c: "barramento e estrela.",
      d: "anel e híbrida.",
      e: "barramento e anel."
    },
    resposta_correta: "e",
    explicacao: "I (todos recebem, um responde) = barramento. II (passa de um a um em sequência) = anel."
  },
  {
    numero: 68,
    tipo: "multipla_escolha",
    enunciado: "Qual é o comprimento de um segmento de rede Fast Ethernet usando o cabo par trançado sem blindagem?",
    alternativas: {
      a: "100m",
      b: "150m",
      c: "185m",
      d: "200m",
      e: "NRA"
    },
    resposta_correta: "a",
    explicacao: "Fast Ethernet (100BASE-TX) com cabo UTP tem comprimento máximo de segmento de 100 metros."
  },
  {
    numero: 69,
    tipo: "dissertativa",
    enunciado: "Qual a diferença entre fibras multímodo e monomodo?",
    explicacao: "Multímodo: núcleo maior, múltiplos raios de luz, menor distância (até ~2 km), menor custo. Monomodo: núcleo menor, um único raio de luz, maior distância (dezenas de km), maior custo e menor atenuação."
  },
  {
    numero: 70,
    tipo: "dissertativa",
    enunciado: "Por que as tranças são importantes para o cabeamento de par trançado?",
    explicacao: "As tranças cancelam interferências eletromagnéticas (EMI) entre os pares (crosstalk), pois os campos magnéticos opostos se anulam mutuamente, melhorando a qualidade do sinal."
  },
  {
    numero: 71,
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
    explicacao: "Cabo coaxial grosso (10BASE5) alcança até 500 metros por segmento. O coaxial fino (10BASE2) alcança 185 metros."
  },
  {
    numero: 72,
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
    explicacao: "10BASE2 (Thinnet) usava cabo coaxial fino RG-58, com segmentos de até 185 metros."
  },
  {
    numero: 73,
    tipo: "multipla_escolha",
    enunciado: "Qual é a principal vantagem da fibra óptica em relação aos cabos de cobre?",
    alternativas: {
      a: "Menor velocidade de transmissão.",
      b: "Imunidade a interferências eletromagnéticas.",
      c: "Facilidade de instalação e manuseio.",
      d: "Apenas cabos de fibra óptica podem ser usados em redes Gigabit Ethernet.",
      e: "NRA"
    },
    resposta_correta: "b",
    explicacao: "Fibra óptica transmite luz, não sinais elétricos, sendo imune a interferências eletromagnéticas (EMI)."
  },
  {
    numero: 74,
    tipo: "multipla_escolha",
    enunciado: "Uma empresa que monta motores de avião sofre alta interferência eletromagnética. Qual meio de transmissão é recomendado para não ser afetado por EMI?",
    alternativas: {
      a: "Fibra óptica",
      b: "UTP",
      c: "STP",
      d: "Coaxial",
      e: "Cat2"
    },
    resposta_correta: "a",
    explicacao: "Fibra óptica é totalmente imune a EMI por usar luz em vez de eletricidade, sendo a melhor escolha em ambientes com alta interferência."
  },
  {
    numero: 75,
    tipo: "multipla_escolha",
    enunciado: "O limite de distância de transmissão recomendada para cabo UTP categoria '5e' é:",
    alternativas: {
      a: "50 metros.",
      b: "70 metros.",
      c: "100 metros.",
      d: "150 metros.",
      e: "250 metros."
    },
    resposta_correta: "c",
    explicacao: "O padrão para UTP Cat5e define 100 metros como distância máxima de segmento para garantir desempenho adequado."
  },
  {
    numero: 76,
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
    explicacao: "Ethernet é definida pelo IEEE 802.3 e usa CSMA/CD como método de controle de acesso ao meio."
  },
  {
    numero: 77,
    tipo: "multipla_escolha",
    enunciado: "Um roteador sem fio está exibindo o endereço IP 192.168.0.1. O que isso pode indicar?",
    alternativas: {
      a: "A função NAT não está funcionando no roteador sem fio.",
      b: "O roteador sem fio foi configurado para usar as frequências no canal 1.",
      c: "O roteador sem fio ainda tem o endereço IP padrão de fábrica.",
      d: "A alocação de endereços IP dinâmicos foi configurada e está funcionando corretamente.",
      e: "Todas as alternativas estão corretas."
    },
    resposta_correta: "c",
    explicacao: "192.168.0.1 é o IP padrão de fábrica da maioria dos roteadores domésticos, indicando que não foi personalizado."
  },
  {
    numero: 78,
    tipo: "multipla_escolha",
    enunciado: "Qual característica NÃO pode ser relacionada ao padrão IEEE 802.11?",
    alternativas: {
      a: "O campo de dados do quadro possui comprimento máximo de 2312 bytes.",
      b: "Existem quatro campos de endereço no quadro, cada um com 48 bits.",
      c: "Oferece um serviço orientado à conexão para comunicação entre dispositivos.",
      d: "Foi criado como padrão para redes locais sem fio.",
      e: "Oferece suporte à fragmentação de quadros IEEE 802.11."
    },
    resposta_correta: "c",
    explicacao: "IEEE 802.11 oferece serviço NÃO orientado à conexão na camada de enlace. A orientação à conexão é função da camada de transporte (TCP)."
  },
  {
    numero: 79,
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
    explicacao: "802.11b: 11 Mbps, 2,4 GHz, alcance de até 100m. Todas as afirmações estão corretas."
  },
  {
    numero: 80,
    tipo: "multipla_escolha",
    enunciado: "Qual mecanismo representa uma alternativa mais segura ao padrão WEP para redes IEEE 802.11?",
    alternativas: {
      a: "WPA, que usa o algoritmo RSA para criptografia.",
      b: "WPA, que usa o algoritmo AES para criptografia.",
      c: "WPA2, que usa o algoritmo AES como mecanismo de criptografia.",
      d: "WPA com TKIP, que troca de chave com frequência.",
      e: "WEP com ajustes para usar AES256."
    },
    resposta_correta: "c",
    explicacao: "WPA2 com AES é o padrão mais seguro dentre as opções. WPA com TKIP é melhor que WEP, mas WPA2/AES é superior."
  },
  {
    numero: 81,
    tipo: "multipla_escolha",
    enunciado: "Sobre as redes locais sem fio, analise: I – Redes 802.11a/b/g podem operar em modos infraestrutura e ad hoc. II – CSMA/CD(A) é o protocolo de acesso ao meio no IEEE 802.11. III – 802.11a/b/g define três classes de quadros: dados, controle e gerenciamento. Está CORRETO:",
    alternativas: {
      a: "I apenas",
      b: "I e II apenas",
      c: "I e III apenas",
      d: "II e III apenas",
      e: "I, II e III"
    },
    resposta_correta: "c",
    explicacao: "I e III corretas. II é falsa: IEEE 802.11 usa CSMA/CA (Collision Avoidance), não CSMA/CD."
  },
  {
    numero: 82,
    tipo: "multipla_escolha",
    enunciado: "Sobre o padrão IEEE 802.11g, qual afirmação NÃO é verdadeira?",
    alternativas: {
      a: "Opera na mesma faixa de frequência do padrão 802.11a",
      b: "Normalmente equipamentos 802.11g são compatíveis com 802.11b",
      c: "Taxa de transferência máxima de 54 Mbps",
      d: "Alcance de 50 a 100m",
      e: "N.R.A"
    },
    resposta_correta: "a",
    explicacao: "802.11g opera em 2,4 GHz, enquanto 802.11a opera em 5 GHz. Eles NÃO operam na mesma faixa."
  },
  {
    numero: 83,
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
    explicacao: "IEEE 802.11a: 54 Mbps na faixa de 5 GHz. Mesma velocidade do 802.11g, mas em frequência diferente."
  },
  {
    numero: 84,
    tipo: "multipla_escolha",
    enunciado: "Uma rede formada apenas por computadores que usam placas de rede sem fio também é conhecida como:",
    alternativas: {
      a: "WiMax",
      b: "Bluetooth",
      c: "AD-HOC",
      d: "Access Point",
      e: "N.R.A"
    },
    resposta_correta: "c",
    explicacao: "Rede ad hoc (ou IBSS): comunicação direta entre dispositivos sem fio sem um ponto de acesso central."
  },
  {
    numero: 85,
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
    explicacao: "O Access Point (AP) faz a ponte entre a rede sem fio (802.11) e a rede cabeada (Ethernet)."
  },
  {
    numero: 86,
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
    explicacao: "O Ponto de Acesso (Access Point) tem como função principal fornecer conectividade sem fio (Wi-Fi) aos clientes."
  },
  {
    numero: 87,
    tipo: "multipla_escolha_multipla",
    enunciado: "Um notebook não consegue descobrir a rede sem fio do escritório. Quais são as duas causas prováveis? (Escolha duas)",
    alternativas: {
      a: "O roteador sem fio está definido para o modo misto.",
      b: "A rede não suporta o protocolo sem fio em uso pelo notebook.",
      c: "O notebook deve ser configurado com o nome do grupo de trabalho do escritório.",
      d: "O notebook não recebeu um endereço IP do roteador sem fio.",
      e: "O roteador sem fio não está transmitindo o SSID."
    },
    respostas_corretas: ["b", "e"],
    explicacao: "O notebook não ver a rede pode ser por: incompatibilidade de protocolo (ex: notebook só suporta 802.11a e a rede é 802.11n) ou SSID oculto (broadcast do SSID desabilitado)."
  }
];
