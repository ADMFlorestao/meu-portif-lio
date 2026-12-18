export type ProjectCategory = "Sistemas web" | "Mobile" | "Documentos" | "Automação e dados";
export type Project = {
 projectCategory: ProjectCategory; usefulFor: string; benefits: string[];
 slug: string; name: string; fullName: string; category: string;
 shortDescription: string; overview: string; image: string; imageAlt: string;
 catalogImage?: string; catalogImageAlt?: string; gallery?: { src: string; alt: string; width?: number; height?: number }[];
 technologies: string[]; capabilities: string[];
 challenge: string; dataInputs: string[]; deliverables: string[]; workflow: string[];
 sectorBenefits: { sector: string; benefit: string }[];
};
export const projects: Project[] = [
  {
    "projectCategory": "Sistemas web",
    "usefulFor": "Operações com reservatórios, medições físicas e controle entre unidades.",
    "benefits": [
      "Centraliza medições",
      "Facilita conciliações",
      "Preserva o histórico operacional"
    ],
    "slug": "mira",
    "name": "M.I.R.A.",
    "fullName": "Gestão operacional do armazenamento de combustível",
    "category": "Sistema Web Empresarial / Full Stack",
    "shortDescription": "Transforma medições físicas em informações sobre os reservatórios. O histórico e a visualização por unidade apoiam a conferência dos volumes e a identificação de diferenças que precisam de análise.",
    "overview": "Ambiente de gestão operacional para armazenamento de combustível, alimentado por medições manuais. Centraliza os dados dos reservatórios e permite acompanhar a operação sem depender de uma sonda eletrônica.",
    "image": "/images/demos/home-2026-11/mira-1.jpg",
    "imageAlt": "Tela de login do M.I.R.A.",
    "technologies": [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma"
    ],
    "capabilities": [
      "Operação multiunidade",
      "Controle de acesso",
      "Medições físicas",
      "Tabelas volumétricas",
      "Conciliação",
      "Históricos",
      "Dashboards e gráficos"
    ],
    "gallery": [
      {
        "src": "/images/demos/home-2026-11/mira-2.jpg",
        "alt": "Área de trabalho do M.I.R.A."
      }
    ],
    "challenge": "Medições dispersas dificultam conferir volumes e acompanhar a evolução dos reservatórios entre unidades.",
    "dataInputs": [
      "Medições manuais dos tanques",
      "Tabelas volumétricas e capacidades",
      "Registros de entradas e histórico por unidade"
    ],
    "deliverables": [
      "Volumes por reservatório",
      "Histórico de medições e diferenças",
      "Gráficos de acompanhamento operacional"
    ],
    "workflow": [
      "Registrar as medições físicas dos reservatórios.",
      "Relacionar as leituras às tabelas volumétricas e aos históricos.",
      "Acompanhar os volumes no painel e investigar diferenças."
    ],
    "sectorBenefits": [
      {
        "sector": "Operação e estoque",
        "benefit": "Centraliza as leituras e facilita a conferência do combustível armazenado."
      },
      {
        "sector": "Gestão de unidades",
        "benefit": "Permite consultar históricos e acompanhar cada unidade com critérios comuns."
      },
      {
        "sector": "Controle operacional",
        "benefit": "Apoia a investigação de diferenças de volume com dados consultáveis."
      }
    ],
    "catalogImage": "/images/demos/home-2026-11/mira-2.jpg",
    "catalogImageAlt": "Área de trabalho do M.I.R.A."
  },
  {
    "projectCategory": "Mobile",
    "usefulFor": "Equipes que registram entregas e evidências em campo e acompanham o processo na gestão.",
    "benefits": [
      "Simplifica registros",
      "Centraliza evidências",
      "Aproxima campo e administração"
    ],
    "slug": "recebe",
    "name": "R.E.C.E.B.E.",
    "fullName": "Controle de estoque e recebimento de mercadorias",
    "category": "Sistema Web/Mobile personalizado",
    "shortDescription": "Concentra registros e evidências em uma experiência web e mobile. A equipe acompanha recebimentos em campo e aprovações, enquanto a administração consulta os relatórios de forma centralizada.",
    "overview": "Controle de estoque e recebimento de mercadorias, materiais e outros itens. Aproxima o registro em campo da conferência administrativa, com organização por lotes e acompanhamento dos recebimentos.",
    "image": "/images/demos/home-2026-11/recebe-1.jpg",
    "imageAlt": "Tela de login do R.E.C.E.B.E.",
    "technologies": [
      "Web responsiva",
      "Experiência mobile",
      "Fluxos administrativos"
    ],
    "capabilities": [
      "Registro em campo",
      "Recebimentos fiscais",
      "Acompanhamento de aprovações",
      "Organização por lotes",
      "Relatórios"
    ],
    "gallery": [
      {
        "src": "/images/demos/home-2026-11/recebe-2.jpg",
        "alt": "Área de trabalho do R.E.C.E.B.E."
      }
    ],
    "challenge": "Registros espalhados entre mensagens e documentos dificultam saber o que chegou, o que depende de conferência e onde estão as evidências.",
    "dataInputs": [
      "Registros de recebimento",
      "Documentos fiscais, fornecedores e lotes",
      "Evidências e situação da conferência"
    ],
    "deliverables": [
      "Histórico de recebimentos por lote",
      "Relatórios administrativos",
      "Consulta da situação das aprovações"
    ],
    "workflow": [
      "Registrar a chegada de mercadorias e materiais em campo.",
      "Organizar documentos e evidências por recebimento e lote.",
      "Conferir as informações e acompanhar os relatórios."
    ],
    "sectorBenefits": [
      {
        "sector": "Estoque e almoxarifado",
        "benefit": "Facilita localizar registros de entrada e acompanhar a chegada de materiais."
      },
      {
        "sector": "Compras e suprimentos",
        "benefit": "Apoia a conferência de entregas e o esclarecimento de pendências com fornecedores."
      },
      {
        "sector": "Administrativo",
        "benefit": "Reúne evidências e relatórios, reduzindo a busca por informações em conversas separadas."
      }
    ],
    "catalogImage": "/images/demos/home-2026-11/recebe-2.jpg",
    "catalogImageAlt": "Área de trabalho do R.E.C.E.B.E."
  },
  {
    "projectCategory": "Documentos",
    "usefulFor": "Áreas que precisam organizar, guardar e localizar documentos digitais com critérios comuns e permissões de acesso.",
    "benefits": [
      "Organiza o arquivo digital",
      "Facilita localizar documentos",
      "Padroniza as pastas"
    ],
    "slug": "prisma",
    "name": "P.R.I.S.M.A.",
    "fullName": "Gerenciamento de arquivo digital e dados em nuvem",
    "category": "Automação e processamento de documentos",
    "shortDescription": "Reúne o arquivo digital em um ambiente de trabalho organizado. O mapa de pastas, a busca e a guarda de documentos ajudam a manter uma estrutura comum entre empresas, áreas e equipes.",
    "overview": "Gerenciador de arquivo digital e banco de dados em nuvem. Organiza a entrada, a guarda e a localização dos documentos em uma estrutura de pastas, com acesso conforme as permissões de cada usuário.",
    "image": "/images/demos/home-2026-11/prisma-1.jpg",
    "imageAlt": "Tela de login do P.R.I.S.M.A.",
    "gallery": [
      {
        "src": "/images/demos/home-2026-11/prisma-2.jpg",
        "alt": "Área de trabalho do P.R.I.S.M.A."
      },
      {
        "src": "/images/projects/prisma/busca-documentos.png",
        "alt": "Busca de documentos no PRISMA com filtros por empresa, tipo, funcionário e competência",
        "width": 1743,
        "height": 622
      },
      {
        "src": "/images/projects/prisma/recursos-humanos.png",
        "alt": "Área de Recursos Humanos do PRISMA com rotinas de holerites, admissão e desligamento",
        "width": 1756,
        "height": 983
      }
    ],
    "technologies": [
      "Aplicação web",
      "Arquivo digital",
      "Banco de dados em nuvem",
      "Permissões de acesso"
    ],
    "capabilities": [
      "Busca de documentos",
      "Guarda de documentos",
      "Mapa de pastas",
      "Estrutura por empresas e áreas",
      "Acesso conforme permissões"
    ],
    "challenge": "Arquivos espalhados e pastas sem padrão dificultam localizar documentos e manter uma organização compartilhada entre setores.",
    "dataInputs": [
      "Documentos digitais",
      "Estrutura de empresas, áreas e pastas",
      "Usuários e permissões"
    ],
    "deliverables": [
      "Arquivo digital organizado",
      "Mapa visual de pastas",
      "Consulta conforme as permissões do usuário"
    ],
    "workflow": [
      "Definir a estrutura de organização e os acessos.",
      "Guardar os documentos nas pastas correspondentes.",
      "Localizar os arquivos pela busca ou pelo mapa de pastas."
    ],
    "sectorBenefits": [
      {
        "sector": "Recursos humanos",
        "benefit": "Organiza documentos por assunto e rotina para consulta da equipe autorizada."
      },
      {
        "sector": "Financeiro e contabilidade",
        "benefit": "Oferece uma estrutura comum para guardar e localizar a documentação de cada área."
      },
      {
        "sector": "Gestão administrativa",
        "benefit": "Torna o arquivo menos dependente de pastas individuais e conhecimento informal."
      }
    ],
    "catalogImage": "/images/demos/home-2026-11/prisma-2.jpg",
    "catalogImageAlt": "Área de trabalho do P.R.I.S.M.A."
  },
  {
    "projectCategory": "Automação e dados",
    "usefulFor": "Processos repetitivos com navegador, arquivos, dados e relatórios recorrentes.",
    "benefits": [
      "Automatiza etapas repetitivas",
      "Organiza históricos",
      "Gera relatórios consistentes"
    ],
    "slug": "isa",
    "name": "I.S.A.",
    "fullName": "Inteligência e Automação de Processos",
    "category": "RPA / Automação empresarial",
    "shortDescription": "Rotinas programadas para coleta, processamento e geração de relatórios.",
    "overview": "Um conjunto de competências e soluções voltado à automação de navegador, leitura de documentos, tratamento de dados e criação de históricos e relatórios.",
    "image": "/images/projects/isa-automacao-processos.png",
    "imageAlt": "Interface do projeto I.S.A. para automação de processos",
    "catalogImage": "/images/projects/isa-automacao-processos.png",
    "catalogImageAlt": "Interface do projeto I.S.A. para automação de processos",
    "technologies": [
      "Python",
      "Playwright",
      "OCR",
      "Tesseract",
      "OpenCV",
      "Pandas",
      "OpenPyXL",
      "PDF"
    ],
    "capabilities": [
      "Automação de navegador",
      "Coleta de dados",
      "Processamento de arquivos",
      "Históricos",
      "Relatórios automáticos",
      "Rotinas programadas"
    ],
    "challenge": "Etapas repetidas de navegação, coleta e tratamento de arquivos consomem tempo e variam quando executadas manualmente.",
    "dataInputs": [
      "Informações coletadas em sistemas e páginas web",
      "Documentos, PDFs e planilhas",
      "Regras definidas para cada automação"
    ],
    "deliverables": [
      "Arquivos e dados processados",
      "Históricos das informações coletadas",
      "Relatórios das rotinas automatizadas"
    ],
    "workflow": [
      "Definir as fontes de informação e as regras do processo.",
      "Executar as etapas de coleta, leitura e tratamento de arquivos.",
      "Organizar os resultados e disponibilizar relatórios para conferência."
    ],
    "sectorBenefits": [
      {
        "sector": "Administrativo",
        "benefit": "Reduz a repetição de tarefas de coleta e organização de arquivos."
      },
      {
        "sector": "Financeiro e controles",
        "benefit": "Apoia a preparação de dados e relatórios recorrentes com critérios definidos."
      },
      {
        "sector": "Operação e gestão",
        "benefit": "Facilita consultar históricos e receber informações organizadas para acompanhamento."
      }
    ]
  },
  {
    "projectCategory": "Sistemas web",
    "usefulFor": "Operações que registram recebimentos, depósitos e fechamentos diários.",
    "benefits": [
      "Organiza movimentações",
      "Apoia o fechamento diário",
      "Consolida relatórios"
    ],
    "slug": "caixa-banhos",
    "name": "Controle de Caixa",
    "fullName": "Registro de caixa para sistema de banhos automatizados",
    "category": "Sistema Web Operacional",
    "shortDescription": "Registro de recebimentos, depósitos e relatórios para uma operação de banhos automatizados.",
    "overview": "Uma interface web para apoiar o fechamento diário, organizar movimentações de caixa e consolidar relatórios da operação.",
    "image": "/images/projects/sistema-caixa-banhos-demo.png",
    "imageAlt": "Sistema demonstrativo de registro de caixa",
    "technologies": [
      "Sistema web",
      "Interface responsiva",
      "Relatórios"
    ],
    "capabilities": [
      "Registro de banhos",
      "Controle de depósitos",
      "Histórico de movimentações",
      "Consolidação de relatórios"
    ],
    "challenge": "O fechamento diário exige reunir recebimentos, depósitos e registros de atendimento; informações dispersas dificultam a conferência.",
    "dataInputs": [
      "Registros de banhos e recebimentos",
      "Depósitos e movimentações do caixa",
      "Período de consulta"
    ],
    "deliverables": [
      "Histórico de movimentações",
      "Relatórios consolidados",
      "Base para o fechamento diário"
    ],
    "workflow": [
      "Registrar os atendimentos e recebimentos.",
      "Organizar as movimentações e os depósitos do período.",
      "Consultar os relatórios e conferir o fechamento."
    ],
    "sectorBenefits": [
      {
        "sector": "Atendimento e operação",
        "benefit": "Padroniza o registro das movimentações da rotina de banhos automatizados."
      },
      {
        "sector": "Caixa e financeiro",
        "benefit": "Reúne informações para conferir recebimentos e depósitos."
      },
      {
        "sector": "Gestão",
        "benefit": "Permite consultar o histórico e acompanhar os registros em relatórios consolidados."
      }
    ]
  },
  {
    "projectCategory": "Automação e dados",
    "usefulFor": "Gestores comerciais e equipes que acompanham o desempenho de vendas por período e categoria.",
    "benefits": [
      "Organiza resultados por período",
      "Facilita comparar categorias",
      "Apoia o acompanhamento da equipe"
    ],
    "slug": "ranking",
    "name": "RANKING",
    "fullName": "Classificação e acompanhamento da equipe de vendas",
    "category": "Gestão de desempenho comercial",
    "shortDescription": "Conduz o envio e a conferência dos relatórios do período. Apresenta classificações em categorias como gasolina aditivada, lubrificantes, produtos automotivos, vendas totais e lucro bruto, além do resultado consolidado.",
    "overview": "Classificação para equipe de vendas a partir de relatórios de vendas. Organiza os dados do período em rankings por categoria e apresenta o resultado final para acompanhamento da gestão.",
    "image": "/images/demos/home-2026-11/ranking-2.jpg",
    "imageAlt": "Área de trabalho do RANKING",
    "technologies": [
      "Aplicação web",
      "Processamento de relatórios PDF",
      "Classificação de vendas",
      "Visualização de resultados"
    ],
    "capabilities": [
      "Envio de relatórios PDF",
      "Conferência dos dados do período",
      "Rankings por categoria",
      "Resultado final consolidado",
      "Histórico de registros",
      "Análise individual",
      "Apresentação de resultados e exportação em PDF"
    ],
    "gallery": [
      {
        "src": "/images/demos/home-2026-11/ranking-1.jpg",
        "alt": "Tela inicial do RANKING"
      }
    ],
    "challenge": "Montar classificações a partir de vários relatórios exige consolidar informações e conferir se todos os dados pertencem ao mesmo período.",
    "dataInputs": [
      "Relatórios PDF de vendas do período",
      "Dados das categorias avaliadas",
      "Cadastro dos funcionários"
    ],
    "deliverables": [
      "Rankings por categoria",
      "Resultado final consolidado",
      "Histórico e apresentações dos resultados"
    ],
    "workflow": [
      "Enviar os relatórios PDF do período.",
      "Conferir os dados e gerar as classificações por categoria.",
      "Consultar o resultado final, apresentar à equipe e salvar no histórico."
    ],
    "sectorBenefits": [
      {
        "sector": "Gestão comercial",
        "benefit": "Facilita comparar categorias e orientar conversas sobre os resultados do período."
      },
      {
        "sector": "Liderança de equipes",
        "benefit": "Oferece uma base organizada para acompanhamento individual e comunicação dos resultados."
      },
      {
        "sector": "Equipe de vendas",
        "benefit": "Torna mais clara a leitura das classificações e das categorias acompanhadas pela gestão."
      }
    ]
  },
  {
    "slug": "auditors-eye",
    "name": "Auditor’s Eye",
    "fullName": "Conciliação bancária por análise de relatórios e extratos",
    "projectCategory": "Automação e dados",
    "category": "Conciliação financeira",
    "overview": "Sistema de conciliação bancária por meio da análise de relatórios e extratos bancários. Compara os registros do caixa com os do banco e destaca correspondências, divergências e itens que precisam de revisão.",
    "shortDescription": "Apresenta os registros lado a lado para apoiar a conferência. Situações como conferido, divergência, só no caixa, só no banco e possível correspondência direcionam a análise; sugestões de vínculo podem ser confirmadas ou rejeitadas pelo responsável.",
    "usefulFor": "Equipes de caixa, financeiro e conferência que comparam movimentações registradas com extratos bancários.",
    "benefits": [
      "Destaca diferenças entre registros",
      "Organiza a conferência financeira",
      "Apoia a revisão das correspondências"
    ],
    "image": "/images/demos/home-2026-11/auditors-eye-1.jpg",
    "imageAlt": "Tela de login do Auditor’s Eye",
    "gallery": [
      {
        "src": "/images/demos/home-2026-11/auditors-eye-2.jpg",
        "alt": "Conferência de transações e correspondências no Auditor’s Eye"
      }
    ],
    "technologies": [
      "Aplicação web",
      "Processamento no navegador",
      "Análise de relatórios e extratos",
      "Comparação de transações"
    ],
    "capabilities": [
      "Comparação entre caixa e banco",
      "Identificação de divergências",
      "Filtros por situação e meio",
      "Consulta de possíveis correspondências",
      "Confirmação ou rejeição de vínculos",
      "Processamento dos relatórios no navegador"
    ],
    "challenge": "A conferência linha a linha pode dificultar a identificação de valores diferentes, registros sem par e correspondências ambíguas.",
    "dataInputs": [
      "Relatórios do caixa",
      "Extratos bancários",
      "Valores, identificadores e meios de pagamento"
    ],
    "deliverables": [
      "Transações classificadas por situação",
      "Diferenças e registros sem correspondência",
      "Comparação detalhada dos pares em revisão"
    ],
    "workflow": [
      "Carregar os relatórios e extratos para comparação no navegador.",
      "Examinar as situações identificadas e os registros sem correspondência.",
      "Revisar os detalhes e confirmar ou rejeitar os vínculos sugeridos."
    ],
    "sectorBenefits": [
      {
        "sector": "Caixa e tesouraria",
        "benefit": "Ajuda a localizar lançamentos sem par e diferenças antes de concluir a conferência."
      },
      {
        "sector": "Financeiro",
        "benefit": "Organiza as pendências para direcionar a análise às transações que exigem atenção."
      },
      {
        "sector": "Controle e auditoria",
        "benefit": "Facilita revisar os pares de registros ao apresentar os campos do caixa e do banco lado a lado."
      }
    ],
    "catalogImage": "/images/demos/home-2026-11/auditors-eye-2.jpg",
    "catalogImageAlt": "Conferência de transações e correspondências no Auditor’s Eye"
  },
  {
    "slug": "atende",
    "name": "ATENDE",
    "fullName": "Gestão de orçamentos e ordens de serviço",
    "projectCategory": "Sistemas web",
    "category": "Gestão de atendimento e serviços",
    "shortDescription": "Reúne orçamentos, ordens de serviço e pendências em uma tela de acompanhamento. A busca por cliente ou número, a identificação do técnico e a situação de cada registro facilitam a consulta da equipe.",
    "overview": "Sistema para organizar orçamentos e ordens de serviço, acompanhando clientes, responsáveis técnicos, pendências e avaliações em um único ambiente.",
    "usefulFor": "Empresas prestadoras de serviços, equipes de atendimento e responsáveis técnicos que precisam acompanhar os registros da operação.",
    "benefits": [
      "Centraliza orçamentos e ordens de serviço",
      "Facilita consultar pendências",
      "Dá visibilidade à situação dos atendimentos"
    ],
    "image": "/images/demos/atende/atende-1.jpg",
    "imageAlt": "Tela de login do ATENDE",
    "catalogImage": "/images/demos/atende/atende-2.jpg",
    "catalogImageAlt": "Acompanhamento de orçamentos e ordens de serviço no ATENDE",
    "gallery": [
      {
        "src": "/images/demos/atende/atende-2.jpg",
        "alt": "ATENDE: acompanhamento por cliente, técnico, avaliação e situação"
      }
    ],
    "technologies": [
      "Aplicação web",
      "Gestão de atendimentos",
      "Organização de registros"
    ],
    "capabilities": [
      "Consulta de orçamentos",
      "Acompanhamento de ordens de serviço",
      "Visualização de pendências",
      "Busca por cliente ou número",
      "Identificação do técnico responsável",
      "Consulta de avaliações e atualizações"
    ],
    "challenge": "Orçamentos e ordens de serviço dispersos dificultam localizar o atendimento, identificar o responsável e saber quais registros precisam de atenção.",
    "dataInputs": [
      "Cliente e descrição do serviço",
      "Número do orçamento ou da ordem de serviço",
      "Técnico responsável, situação, avaliação e atualização"
    ],
    "deliverables": [
      "Lista centralizada dos atendimentos",
      "Consulta por tipo de registro e pendências",
      "Visão da situação e do responsável por cada serviço"
    ],
    "workflow": [
      "Registrar o orçamento ou a ordem de serviço com os dados do atendimento.",
      "Consultar os registros por cliente, número ou tipo e acompanhar as pendências.",
      "Acompanhar a situação, o técnico responsável e as avaliações registradas."
    ],
    "sectorBenefits": [
      {
        "sector": "Atendimento e comercial",
        "benefit": "Facilita encontrar orçamentos e informar ao cliente a situação do seu atendimento."
      },
      {
        "sector": "Equipe técnica",
        "benefit": "Torna visíveis os serviços e os responsáveis, apoiando a organização das demandas."
      },
      {
        "sector": "Gestão operacional",
        "benefit": "Reúne pendências, situações e avaliações para apoiar o acompanhamento da prestação de serviços."
      }
    ]
  },
  {
    "slug": "eixo",
    "name": "EIXO",
    "fullName": "Gestão de serviços, custos e resultados operacionais",
    "projectCategory": "Sistemas web",
    "category": "Gestão de serviços e análise operacional",
    "shortDescription": "Reúne ordens de serviço, receitas, custos diretos e tempos de execução. Permite comparar resultados por técnico e período, identificar atendimentos com prejuízo e simular orçamentos considerando deslocamento, peças e margem desejada.",
    "overview": "Sistema de gestão de serviços para acompanhar o resultado direto de cada atendimento e da operação por unidade. Conecta ordens de serviço, equipe e simulação de orçamento em um ambiente de consulta.",
    "usefulFor": "Empresas de manutenção e assistência técnica que precisam acompanhar custos, produtividade e resultados dos serviços.",
    "benefits": [
      "Evidencia custos por atendimento",
      "Apoia a formação de orçamentos",
      "Facilita acompanhar resultados da equipe"
    ],
    "image": "/images/demos/eixo/eixo-1.jpg",
    "imageAlt": "Tela de login do EIXO",
    "catalogImage": "/images/demos/eixo/eixo-2.png",
    "catalogImageAlt": "Visão geral de receitas, custos e resultados dos serviços no EIXO",
    "gallery": [
      {
        "src": "/images/demos/eixo/eixo-2.png",
        "alt": "EIXO: resultado dos serviços, receita e custo e comparação por técnico"
      },
      {
        "src": "/images/demos/eixo/eixo-3.png",
        "alt": "EIXO: simulação de orçamento com execução, deslocamento, peças e margem desejada"
      },
      {
        "src": "/images/demos/eixo/eixo-4.png",
        "alt": "EIXO: consulta de ordens de serviço com custo, resultado e margem por atendimento"
      }
    ],
    "technologies": [
      "Aplicação web",
      "Visualização de dados",
      "Gestão de ordens de serviço",
      "Simulação de custos"
    ],
    "capabilities": [
      "Acompanhamento por unidade e período",
      "Consulta por técnico e cliente",
      "Comparação de receitas e custos diretos",
      "Análise de tempos reais e sugeridos",
      "Identificação de serviços com prejuízo",
      "Simulação de orçamento e margem",
      "Importação e exportação de histórico CSV"
    ],
    "challenge": "A receita de um atendimento, isoladamente, não mostra quanto restou após execução, deslocamento, peças e outras despesas registradas. Dados dispersos dificultam comparar serviços e preparar novos orçamentos.",
    "dataInputs": [
      "Receita líquida e registros de ordens de serviço",
      "Técnico, unidade e período do atendimento",
      "Horas de execução, tempo de trânsito e quilometragem",
      "Custo por quilômetro, peças e outras despesas",
      "Margem desejada para simulação"
    ],
    "deliverables": [
      "Resultado direto e margem por ordem de serviço",
      "Comparativos de receita e custo e resultado por técnico",
      "Consulta de serviços com prejuízo e diferenças de tempo",
      "Simulação de preço para a margem desejada"
    ],
    "workflow": [
      "Registrar ou importar os atendimentos com receitas, tempos e custos.",
      "Consultar resultados por unidade, período, técnico ou cliente.",
      "Simular novos orçamentos e revisar os componentes de custo antes de definir o preço."
    ],
    "sectorBenefits": [
      {
        "sector": "Gestão operacional",
        "benefit": "Facilita localizar atendimentos com resultado negativo e comparar os tempos realizados com os sugeridos."
      },
      {
        "sector": "Comercial e orçamentos",
        "benefit": "Apoia a composição do orçamento ao reunir execução, deslocamento, peças, despesas e margem pretendida."
      },
      {
        "sector": "Equipe técnica",
        "benefit": "Organiza o acompanhamento dos serviços e dos tempos por responsável."
      },
      {
        "sector": "Financeiro e administração",
        "benefit": "Torna visível o resultado direto dos serviços, considerando os custos lançados. Não equivale ao lucro líquido após todas as despesas da empresa."
      }
    ]
  },
{
  "slug": "elo",
  "name": "ELO",
  "fullName": "Relacionamento e Gestão Comercial",
  "projectCategory": "Sistemas web",
  "category": "CRM e acompanhamento comercial",
  "shortDescription": "Reúne clientes, oportunidades e histórico de atendimento em um CRM demonstrativo. O funil organiza o acompanhamento comercial, enquanto a assistente Nina simula a qualificação inicial e o repasse ao vendedor. Na aplicação para pós-vendas de máquinas, permite consultar a condição informada dos equipamentos e as pendências de contato.",
  "overview": "Ambiente de relacionamento e gestão comercial para organizar a carteira, acompanhar oportunidades e dar continuidade aos atendimentos. A demonstração apresenta o uso no pós-vendas de máquinas, peças e serviços, com dados fictícios e chatbot simulado, sem envio real de mensagens ao WhatsApp.",
  "usefulFor": "Equipes comerciais e de pós-vendas que precisam organizar clientes, responsáveis, oportunidades e próximos contatos.",
  "benefits": [
    "Organiza a carteira e o funil",
    "Facilita a continuidade do atendimento",
    "Evidencia oportunidades e pendências"
  ],
  "image": "/images/demos/elo/elo-1.jpg",
  "imageAlt": "Tela de login do ELO — Relacionamento e Gestão Comercial",
  "catalogImage": "/images/demos/elo/elo-2.jpg",
  "catalogImageAlt": "ELO: acompanhamento das máquinas dos clientes e pendências de contato",
  "gallery": [
    {
      "src": "/images/demos/elo/elo-2.jpg",
      "alt": "ELO: acompanhamento das máquinas dos clientes e pendências de contato"
    },
    {
      "src": "/images/demos/elo/elo-3.jpg",
      "alt": "ELO: funil de vendas com oportunidades e responsáveis"
    },
    {
      "src": "/images/demos/elo/elo-4.jpg",
      "alt": "ELO: configuração do primeiro contato simulado com a assistente Nina"
    },
    {
      "src": "/images/demos/elo/elo-5.jpg",
      "alt": "ELO: resultados comerciais por filial e vendedor"
    }
  ],
  "technologies": [
    "HTML",
    "CSS",
    "JavaScript",
    "Armazenamento local no navegador"
  ],
  "capabilities": [
    "Cadastro e consulta de clientes",
    "Funil de oportunidades comerciais",
    "Filtros por filial e vendedor",
    "Prioridades por regras explicáveis",
    "Histórico de atendimento",
    "Qualificação e transferência simuladas",
    "Acompanhamento da condição informada das máquinas",
    "Relatórios demonstrativos por filial"
  ],
  "challenge": "Cadastros e conversas dispersos dificultam saber quem atende cada cliente, quais oportunidades estão em andamento e quando retomar o contato. No pós-vendas, a condição informada dos equipamentos também precisa estar disponível à equipe.",
  "dataInputs": [
    "Cadastro de clientes, filial e vendedor responsável",
    "Etapa comercial, valores e histórico de atendimento",
    "Autorização e última interação de contato",
    "Condição relatada da máquina e necessidades de peças ou serviços"
  ],
  "deliverables": [
    "Carteira organizada por responsável e etapa",
    "Visão de oportunidades e pendências de contato",
    "Resumo da qualificação simulada para o vendedor",
    "Consulta dos resultados registrados por filial"
  ],
  "workflow": [
    "Consultar a carteira e identificar oportunidades e contatos pendentes.",
    "Registrar o atendimento ou simular a qualificação com a assistente Nina.",
    "Encaminhar a conversa ao vendedor e acompanhar a oportunidade no funil.",
    "Consultar a situação informada das máquinas e os resultados comerciais registrados."
  ],
  "sectorBenefits": [
    {
      "sector": "Comercial e vendas",
      "benefit": "Facilita visualizar oportunidades por etapa e responsável, apoiando a definição do próximo contato."
    },
    {
      "sector": "Atendimento e relacionamento",
      "benefit": "Reúne o histórico e demonstra o repasse do atendimento entre assistente e vendedor, preservando o contexto da conversa."
    },
    {
      "sector": "Pós-vendas, peças e serviços",
      "benefit": "Relaciona o cliente à condição informada da máquina e às necessidades relatadas, apoiando a preparação do atendimento humano. Não realiza diagnóstico técnico."
    },
    {
      "sector": "Gestão comercial",
      "benefit": "Permite consultar a carteira e os resultados demonstrativos por filial e vendedor. Os dados das capturas são fictícios e não representam resultados de clientes."
    }
  ]
}
];
