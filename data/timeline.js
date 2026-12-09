/* Chatbot timeline (lab tool chatbot-timeline). Timeline entries, companies, layers and ideas: Hélder Palheira (from his
 * recursos/timeline-chatbots/dados.js, 9 December 2026), texts in Portuguese, kept as he wrote them.
 * items: q = quarter, e = company, c = layer (chatbot | fechado | aberto), t = title, d = text, u = official source.
 * hoje: what each chatbot runs today, only from official sources; anything not confirmed says so.
 * The same object is read by slides (CeL decks) that show a live summary: keep hoje[].slide short (max 110 characters). */
window.CEL_CHATBOT_TIMELINE = window.DATA = {
 "updated": "2026-12-09",
 "empresas": {
  "openai": {
   "nome": "OpenAI",
   "chatbot": "ChatGPT",
   "cor": "#10A37F",
   "fechados": "GPT-4, GPT-4o, o1, GPT-5, GPT-6",
   "abertos": "gpt-oss (2025)"
  },
  "anthropic": {
   "nome": "Anthropic",
   "chatbot": "Claude",
   "cor": "#C56A3E",
   "fechados": "Claude Haiku, Sonnet, Opus, Fable e Mythos",
   "abertos": ""
  },
  "google": {
   "nome": "Google",
   "chatbot": "Gemini",
   "nota": "até 2024, Bard",
   "cor": "#3B82F6",
   "fechados": "Gemini, com o mesmo nome do chatbot",
   "abertos": "Gemma; MedGemma, para saúde"
  },
  "microsoft": {
   "nome": "Microsoft",
   "chatbot": "Copilot",
   "nota": "até 2023, Bing Chat. Corre modelos da OpenAI e, no Microsoft 365, também da Anthropic",
   "cor": "#7C3AED",
   "fechados": "MAI, próprios, desde 2025",
   "abertos": "Phi"
  },
  "meta": {
   "nome": "Meta",
   "chatbot": "Meta AI",
   "nota": "desde setembro de 2026, também o agente Muse",
   "cor": "#D6297E",
   "fechados": "Muse Spark e Muse Wonder, desde 2026",
   "abertos": "Llama 2 a Llama 4; o último é de 2025"
  },
  "xai": {
   "nome": "xAI",
   "chatbot": "Grok",
   "cor": "#5B6472",
   "fechados": "Grok 2 a Grok 4.7",
   "abertos": "Grok-1 e Grok 2, já com pesos publicados"
  },
  "mistral": {
   "nome": "Mistral",
   "chatbot": "Le Chat",
   "nota": "agora Vibe",
   "cor": "#E2620C",
   "fechados": "Mistral Large (2024), Medium 3",
   "abertos": "Mistral 7B, Mixtral, Small, Medium 3.5, Large 3 e 4"
  },
  "deepseek": {
   "nome": "DeepSeek",
   "chatbot": "DeepSeek",
   "cor": "#0E7FA6",
   "fechados": "",
   "abertos": "DeepSeek-V3, R1, V4"
  },
  "alibaba": {
   "nome": "Alibaba",
   "chatbot": "Qwen",
   "cor": "#615CED",
   "fechados": "Qwen-Max",
   "abertos": "Qwen3, Qwen4"
  }
 },
 "camadas": {
  "chatbot": {
   "nome": "Chatbot",
   "plural": "Chatbots",
   "def": "A aplicação que se usa: ChatGPT, Gemini, Copilot. Pode correr vários modelos, e mudar de modelo sem mudar de nome."
  },
  "fechado": {
   "nome": "Modelo fechado",
   "plural": "Modelos fechados",
   "def": "Só se usa pelo serviço do fabricante, no chatbot ou por API. Os dados passam pelos servidores dele ou de um parceiro."
  },
  "aberto": {
   "nome": "Modelo aberto",
   "plural": "Modelos abertos",
   "def": "Os pesos podem descarregar-se e correr num servidor próprio, por exemplo o da instituição."
  }
 },
 "ideias": [
  {
   "t": "O chatbot não é o modelo",
   "d": "O ChatGPT já correu sobre o GPT-3.5, o GPT-4, o GPT-4o, o GPT-5 e o GPT-6. A mesma pergunta pode ter respostas diferentes conforme o modelo: veja qual está a usar."
  },
  {
   "t": "O mesmo modelo está em vários chatbots",
   "d": "Os modelos da OpenAI estão no ChatGPT e no Copilot; os da Anthropic, no Claude e no Microsoft 365 Copilot. O nome do chatbot não diz quem trata os dados: no Copilot, os modelos da Anthropic correm fora dos ambientes da Microsoft, sob os termos da Anthropic."
  },
  {
   "t": "Aberto quer dizer que pode correr na instituição",
   "d": "Num servidor da instituição, os dados dos doentes não saem de casa. Um modelo fechado só se usa pelo serviço do fabricante: com dados de doentes, isso pede base legal, contrato de subcontratação e, em regra, avaliação de impacto (RGPD). Aberto não quer dizer melhor, nem mais seguro por si só."
  }
 ],
 "items": [
  {
   "q": "2022-Q4",
   "e": "openai",
   "c": "chatbot",
   "t": "ChatGPT (GPT-3.5)",
   "d": "Lançamento a 30 nov 2022 — 1M de utilizadores em 5 dias."
  },
  {
   "q": "2023-Q1",
   "e": "openai",
   "c": "chatbot",
   "t": "API + ChatGPT Plus",
   "d": "Acesso por API e subscrição paga."
  },
  {
   "q": "2023-Q1",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-4",
   "d": "A 14 mar: modelo multimodal (texto e imagem) que passa a correr no ChatGPT Plus e na API. É o modelo por trás do Bing Chat da Microsoft.",
   "u": "https://openai.com/index/gpt-4-research/"
  },
  {
   "q": "2023-Q1",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 1",
   "d": "A Anthropic lança o primeiro Claude."
  },
  {
   "q": "2023-Q1",
   "e": "google",
   "c": "chatbot",
   "t": "Bard (anúncio)",
   "d": "Google responde com o Bard, o futuro Gemini."
  },
  {
   "q": "2023-Q1",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Bing Chat (com GPT-4)",
   "d": "A Microsoft integra a IA no motor de busca."
  },
  {
   "q": "2023-Q2",
   "e": "openai",
   "c": "chatbot",
   "t": "Plugins + navegação web",
   "d": "O ChatGPT ganha ferramentas e app para telemóvel."
  },
  {
   "q": "2023-Q3",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 2 · contexto 100k",
   "d": "Janela de contexto muito maior; foco em documentos longos."
  },
  {
   "q": "2023-Q3",
   "e": "meta",
   "c": "aberto",
   "t": "Llama 2",
   "d": "Meta lança um modelo aberto e de uso comercial."
  },
  {
   "q": "2023-Q3",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral 7B",
   "d": "Startup europeia; modelo aberto e eficiente."
  },
  {
   "q": "2023-Q4",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-4 Turbo · GPTs · voz e visão",
   "d": "Assistentes personalizados (GPTs), GPT-4V e DALL·E 3."
  },
  {
   "q": "2023-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 1.0 (Ultra, Pro, Nano)",
   "d": "A 6 dez: primeira família de modelos Gemini. O Bard passa a usar o Gemini Pro; o nome do chatbot só muda em fevereiro."
  },
  {
   "q": "2023-Q4",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Copilot",
   "d": "O Bing Chat passa a Copilot; entra no Windows e no Microsoft 365."
  },
  {
   "q": "2023-Q4",
   "e": "xai",
   "c": "chatbot",
   "t": "Grok (anúncio)",
   "d": "A xAI, de Elon Musk, entra na corrida."
  },
  {
   "q": "2023-Q4",
   "e": "mistral",
   "c": "aberto",
   "t": "Mixtral 8x7B",
   "d": "Arquitetura 'mixture-of-experts', aberta."
  },
  {
   "q": "2024-Q1",
   "e": "openai",
   "c": "fechado",
   "t": "Sora (vídeo, pré-visualização)",
   "d": "Geração de vídeo a partir de texto."
  },
  {
   "q": "2024-Q1",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 3 (Opus/Sonnet/Haiku)",
   "d": "Família de três tamanhos; salto de qualidade."
  },
  {
   "q": "2024-Q1",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 1.5 · 1M tokens",
   "d": "Contexto gigante (livros inteiros de uma vez)."
  },
  {
   "q": "2024-Q1",
   "e": "google",
   "c": "chatbot",
   "t": "O Bard passa a Gemini",
   "d": "A 8 fev: o chatbot muda de nome e ganha app. «Gemini» passa a ser o nome do chatbot e da família de modelos.",
   "u": "https://blog.google/products/gemini/bard-gemini-advanced-app/"
  },
  {
   "q": "2024-Q1",
   "e": "google",
   "c": "aberto",
   "t": "Gemma",
   "d": "A 21 fev: os primeiros modelos abertos da Google (2B e 7B), feitos com a investigação do Gemini.",
   "u": "https://blog.google/technology/developers/gemma-open-models/"
  },
  {
   "q": "2024-Q1",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Copilot Pro · GPTs",
   "d": "Versão paga e assistentes personalizados no Office."
  },
  {
   "q": "2024-Q1",
   "e": "xai",
   "c": "aberto",
   "t": "Grok-1 com pesos abertos",
   "d": "A 17 mar: a xAI publica os pesos do Grok-1 (314B, MoE), sob Apache 2.0.",
   "u": "https://github.com/xai-org/grok-1"
  },
  {
   "q": "2024-Q1",
   "e": "mistral",
   "c": "fechado",
   "t": "Mistral Large",
   "d": "Modelo de topo da Mistral."
  },
  {
   "q": "2024-Q2",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-4o · multimodal em tempo real",
   "d": "Texto, voz e imagem no mesmo modelo, em direto."
  },
  {
   "q": "2024-Q2",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 3.5 Sonnet · Artifacts",
   "d": "Melhor código; painel para criar artefactos."
  },
  {
   "q": "2024-Q2",
   "e": "google",
   "c": "chatbot",
   "t": "Gemini no Workspace",
   "d": "Integração no Gmail, Docs e Android."
  },
  {
   "q": "2024-Q2",
   "e": "google",
   "c": "aberto",
   "t": "Gemma 2",
   "d": "A 27 jun: 9B e 27B, com pesos para descarregar.",
   "u": "https://blog.google/technology/developers/google-gemma-2/"
  },
  {
   "q": "2024-Q2",
   "e": "microsoft",
   "c": "aberto",
   "t": "Phi-3",
   "d": "A 23 abr: modelos abertos pequenos da Microsoft, a partir de 3,8B, para correr no próprio dispositivo.",
   "u": "https://azure.microsoft.com/en-us/blog/introducing-phi-3-redefining-whats-possible-with-slms/"
  },
  {
   "q": "2024-Q2",
   "e": "meta",
   "c": "aberto",
   "t": "Llama 3",
   "d": "A 18 abr: 8B e 70B, de pesos abertos.",
   "u": "https://ai.meta.com/blog/meta-llama-3/"
  },
  {
   "q": "2024-Q2",
   "e": "meta",
   "c": "chatbot",
   "t": "Meta AI com Llama 3",
   "d": "A 18 abr: o assistente da Meta chega ao WhatsApp, Instagram, Facebook e Messenger, em inglês e ainda fora da UE.",
   "u": "https://about.fb.com/news/2024/04/meta-ai-assistant-built-with-llama-3/"
  },
  {
   "q": "2024-Q3",
   "e": "openai",
   "c": "fechado",
   "t": "OpenAI o1 · raciocínio",
   "d": "Modelos que 'pensam' antes de responder."
  },
  {
   "q": "2024-Q3",
   "e": "meta",
   "c": "aberto",
   "t": "Llama 3.1 405B · 3.2 visão",
   "d": "Modelo aberto gigante; versões com visão."
  },
  {
   "q": "2024-Q3",
   "e": "xai",
   "c": "fechado",
   "t": "Grok-2",
   "d": "Segunda geração, com geração de imagem."
  },
  {
   "q": "2024-Q4",
   "e": "openai",
   "c": "chatbot",
   "t": "Canvas · Sora lançado",
   "d": "Edição lado-a-lado; vídeo disponível."
  },
  {
   "q": "2024-Q4",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 3.5 · 'computer use'",
   "d": "Primeiro passo agente: controla o computador."
  },
  {
   "q": "2024-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 2.0 · agentic",
   "d": "Orientado a agentes; Flash rápido."
  },
  {
   "q": "2024-Q4",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Copilot no Microsoft 365",
   "d": "Integrado no Word, Excel, Outlook e Teams."
  },
  {
   "q": "2024-Q4",
   "e": "microsoft",
   "c": "aberto",
   "t": "Phi-4",
   "d": "A 12 dez: 14B, especializado em matemática e problemas complexos, com pesos no Hugging Face.",
   "u": "https://techcommunity.microsoft.com/blog/aiplatformblog/introducing-phi-4-microsoft%E2%80%99s-newest-small-language-model-specializing-in-comple/4357090"
  },
  {
   "q": "2024-Q4",
   "e": "meta",
   "c": "aberto",
   "t": "Llama 3.3 70B",
   "d": "Desempenho de topo num modelo mais pequeno."
  },
  {
   "q": "2024-Q4",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-V3",
   "d": "Modelo aberto chinês, muito forte e barato."
  },
  {
   "q": "2025-Q1",
   "e": "openai",
   "c": "chatbot",
   "t": "Operator · Deep Research",
   "d": "Agente que navega e faz tarefas; investigação automática."
  },
  {
   "q": "2025-Q1",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 3.7 · raciocínio híbrido",
   "d": "Responde depressa ou 'pensa' conforme a tarefa."
  },
  {
   "q": "2025-Q1",
   "e": "google",
   "c": "aberto",
   "t": "Gemma 3",
   "d": "A 12 mar: de 1B a 27B, a correr num só GPU. É a base do MedGemma.",
   "u": "https://blog.google/technology/developers/gemma-3/"
  },
  {
   "q": "2025-Q1",
   "e": "xai",
   "c": "fechado",
   "t": "Grok-3",
   "d": "Salto de capacidade da xAI."
  },
  {
   "q": "2025-Q1",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral Small 3 · Le Chat",
   "d": "App própria; modelo compacto."
  },
  {
   "q": "2025-Q1",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-R1 · raciocínio aberto",
   "d": "Abala o mercado: raciocínio ao nível dos melhores, aberto."
  },
  {
   "q": "2025-Q2",
   "e": "openai",
   "c": "chatbot",
   "t": "Imagens no GPT-4o",
   "d": "Geração de imagem integrada (a onda 'Ghibli')."
  },
  {
   "q": "2025-Q2",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude 4 (Opus/Sonnet)",
   "d": "Nova geração; forte em código e agentes."
  },
  {
   "q": "2025-Q2",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 2.5 Pro",
   "d": "Raciocínio 'Deep Think'; topo de tabela."
  },
  {
   "q": "2025-Q2",
   "e": "google",
   "c": "aberto",
   "t": "MedGemma",
   "d": "Variantes do Gemma 3 para texto e imagem médica: 4B multimodal e 27B de texto. Anunciado no Google I/O."
  },
  {
   "q": "2025-Q2",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Agentes no Copilot",
   "d": "Agentes (Researcher, Analyst) para tarefas de trabalho."
  },
  {
   "q": "2025-Q2",
   "e": "meta",
   "c": "aberto",
   "t": "Llama 4 (Scout/Maverick)",
   "d": "Nova geração aberta, multimodal."
  },
  {
   "q": "2025-Q2",
   "e": "mistral",
   "c": "aberto",
   "t": "Magistral · Devstral",
   "d": "Modelos de raciocínio e de código."
  },
  {
   "q": "2025-Q2",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen3",
   "d": "Série aberta sob Apache 2.0, de 1.7B a 235B. O topo de gama é Mixture-of-Experts (235B totais, 22B activos)."
  },
  {
   "q": "2025-Q3",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-5",
   "d": "Nova geração da OpenAI."
  },
  {
   "q": "2025-Q3",
   "e": "openai",
   "c": "aberto",
   "t": "gpt-oss",
   "d": "A 5 ago: os primeiros modelos de pesos abertos da OpenAI desde o GPT-2 (120B e 20B), sob Apache 2.0.",
   "u": "https://openai.com/index/introducing-gpt-oss/"
  },
  {
   "q": "2025-Q3",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Sonnet 4.5",
   "d": "Foco em agentes e uso prolongado."
  },
  {
   "q": "2025-Q3",
   "e": "google",
   "c": "aberto",
   "t": "MedGemma 27B multimodal · MedSigLIP",
   "d": "O 27B ganha visão; chega o MedSigLIP (0.9B) para classificação de imagem sem treino prévio."
  },
  {
   "q": "2025-Q3",
   "e": "microsoft",
   "c": "fechado",
   "t": "MAI-1 (pré-visualização)",
   "d": "A 28 ago: os primeiros modelos próprios da Microsoft AI, de texto e de voz, para entrar no Copilot. Até aqui o Copilot assentava nos modelos da OpenAI.",
   "u": "https://microsoft.ai/news/two-new-in-house-models/"
  },
  {
   "q": "2025-Q3",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Claude no Microsoft 365 Copilot",
   "d": "A 24 set: além dos modelos da OpenAI, o Copilot passa a oferecer os da Anthropic. Correm fora dos ambientes geridos pela Microsoft, sob os termos da Anthropic.",
   "u": "https://www.microsoft.com/en-us/microsoft-365/blog/2025/09/24/expanding-model-choice-in-microsoft-365-copilot/"
  },
  {
   "q": "2025-Q3",
   "e": "xai",
   "c": "fechado",
   "t": "Grok-4",
   "d": "Topo de capacidade da xAI."
  },
  {
   "q": "2025-Q3",
   "e": "xai",
   "c": "aberto",
   "t": "Pesos do Grok 2",
   "d": "Em agosto, a xAI publica os pesos do Grok 2, de 2024, com licença comunitária própria. Os do Grok 3, prometidos para 2026, não saíram.",
   "u": "https://huggingface.co/xai-org/grok-2"
  },
  {
   "q": "2025-Q3",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-V3.1",
   "d": "Atualização do modelo aberto."
  },
  {
   "q": "2025-Q3",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen3-2507",
   "d": "Janela de contexto sobe a 1 milhão de tokens."
  },
  {
   "q": "2025-Q4",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-5.1 · navegador Atlas",
   "d": "O Atlas, navegador com o ChatGPT integrado, sai em outubro; o GPT-5.1 em novembro."
  },
  {
   "q": "2025-Q4",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Haiku 4.5 · Opus 4.5",
   "d": "Haiku 4.5 em outubro, rápido e barato; Opus 4.5 em novembro, o topo de gama."
  },
  {
   "q": "2025-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 3",
   "d": "Nova geração da Google."
  },
  {
   "q": "2025-Q4",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral 3 (Large 3)",
   "d": "Nova geração europeia."
  },
  {
   "q": "2025-Q4",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-V3.2",
   "d": "Continuação da série aberta."
  },
  {
   "q": "2026-Q1",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-5.x",
   "d": "Atualizações sucessivas do GPT-5."
  },
  {
   "q": "2026-Q1",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Opus 4.6",
   "d": "Atualização de topo."
  },
  {
   "q": "2026-Q1",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 3.x Pro",
   "d": "Refinamento da geração 3."
  },
  {
   "q": "2026-Q1",
   "e": "google",
   "c": "aberto",
   "t": "MedGemma 1.5 · MedASR",
   "d": "A 13 jan: TC, RM, histopatologia, imagem longitudinal e leitura de documentos clínicos. O MedASR faz ditado médico com menos 58% de erros em RX de tórax."
  },
  {
   "q": "2026-Q1",
   "e": "xai",
   "c": "fechado",
   "t": "Grok 4.x",
   "d": "Nova iteração da xAI."
  },
  {
   "q": "2026-Q1",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral Small 4",
   "d": "A 16 mar: um só modelo multimodal para instruções, raciocínio e código, sob Apache 2.0.",
   "u": "https://mistral.ai/news/mistral-small-4/"
  },
  {
   "q": "2026-Q1",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen3.5",
   "d": "Sai a 16 fev com um MoE de 397B-A17B; os tamanhos médios a 24 fev e os pequenos (9B a 0.8B) a 2 mar."
  },
  {
   "q": "2026-Q2",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-5.5",
   "d": "A 23 abr: mais forte em código, uso do computador e trabalho de conhecimento. A 5 mai, o GPT-5.5 Instant passa a modelo por omissão no ChatGPT.",
   "u": "https://openai.com/index/introducing-gpt-5-5/"
  },
  {
   "q": "2026-Q2",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Fable 5 · Sonnet 5",
   "d": "Fable 5 a 9 jun, o modelo de topo; Sonnet 5 a 30 jun.",
   "u": "https://www.anthropic.com/news/claude-fable-5-mythos-5"
  },
  {
   "q": "2026-Q2",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 3.5 Flash",
   "d": "A 19 mai, no Google I/O: família 3.5, orientada a agentes. O 3.5 Flash passa a modelo por omissão na app Gemini.",
   "u": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/"
  },
  {
   "q": "2026-Q2",
   "e": "google",
   "c": "aberto",
   "t": "Gemma 4",
   "d": "A 2 abr: quatro tamanhos, do telemóvel aos 31B, agora sob Apache 2.0. É a base do MedGemma 2.",
   "u": "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/"
  },
  {
   "q": "2026-Q2",
   "e": "meta",
   "c": "fechado",
   "t": "Muse Spark",
   "d": "A 8 abr: primeiro modelo da Meta Superintelligence Labs, já sem a marca Llama e sem pesos abertos. Não há Llama novo desde o Llama 4.",
   "u": "https://ai.meta.com/blog/introducing-muse-spark-msl/"
  },
  {
   "q": "2026-Q2",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral Medium 3.5",
   "d": "A 28 abr: modelo denso de 128B, de pesos abertos, com agentes de código remotos no Vibe.",
   "u": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04"
  },
  {
   "q": "2026-Q2",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-V4 (pré-visualização)",
   "d": "A 24 abr: V4-Pro e V4-Flash, de pesos abertos, com contexto de 1 milhão de tokens.",
   "u": "https://api-docs.deepseek.com/news/news260424/"
  },
  {
   "q": "2026-Q2",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen3.6",
   "d": "35B-A3B a 16 abr e 27B a 22 abr."
  },
  {
   "q": "2026-Q3",
   "e": "openai",
   "c": "chatbot",
   "t": "Agentes que constroem",
   "d": "Ferramentas que geram apps a partir de instruções em linguagem natural."
  },
  {
   "q": "2026-Q3",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-6 Astra",
   "d": "A 3 set: primeiro modelo da geração 6, para organizações e planos pagos.",
   "u": "https://openai.com/index/gpt-6-astra/"
  },
  {
   "q": "2026-Q3",
   "e": "openai",
   "c": "chatbot",
   "t": "GPTs vão ser retirados",
   "d": "A 11 set a OpenAI anuncia o fim dos GPTs personalizados. Passam a plugins: as instruções viram uma skill.",
   "u": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
  },
  {
   "q": "2026-Q3",
   "e": "openai",
   "c": "chatbot",
   "t": "1,2 mil milhões por semana",
   "d": "Utilizadores semanais do ChatGPT anunciados no DevDay, a 29 set. Um ano antes eram 800 milhões.",
   "u": "https://openai.com/index/devday-2026-recap/"
  },
  {
   "q": "2026-Q3",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-6.1 Sol",
   "d": "A 29 set, no DevDay: perto do GPT-6 Astra a um quinto do preço. No ChatGPT Work e no Codex, ainda não no chat.",
   "u": "https://openai.com/index/introducing-gpt-6-1-sol/"
  },
  {
   "q": "2026-Q3",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Opus 5 · família 5.5",
   "d": "Opus 5 a 24 jul. A família 5.5 começa com o Opus 5.5 (22 set) e o Sonnet 5.5 (28 set).",
   "u": "https://www.anthropic.com/news/claude-opus-5"
  },
  {
   "q": "2026-Q3",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Fable 5.1",
   "d": "A 1 set, com o Mythos 5.1: sucede ao Fable 5 como modelo de topo."
  },
  {
   "q": "2026-Q3",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 3.7 Flash",
   "d": "Anunciado em agosto, no resumo mensal da Google.",
   "u": "https://blog.google/innovation-and-ai/technology/google-ai-updates-august-2026/"
  },
  {
   "q": "2026-Q3",
   "e": "google",
   "c": "chatbot",
   "t": "Skills no Gemini",
   "d": "A 30 set: instruções reutilizáveis, chamadas com /. Vão substituir os Gems.",
   "u": "https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/"
  },
  {
   "q": "2026-Q3",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 3.8 Flash",
   "d": "A 2 set: terceiro Flash em seis semanas, mais forte em código e agentes. Sai com uma variante para cibersegurança, de acesso restrito."
  },
  {
   "q": "2026-Q3",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 4 Argon",
   "d": "A 30 set: novo modelo de topo, para raciocínio longo em engenharia de software, trabalho jurídico e financeiro e cibersegurança. Começa restrito a defensores de cibersegurança.",
   "u": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/"
  },
  {
   "q": "2026-Q3",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Novo Copilot: Home, Code, Autopilot",
   "d": "A 25 set: Chat e Cowork num só ponto de partida, criação de soluções sem programar, e um agente que trabalha em segundo plano.",
   "u": "https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/"
  },
  {
   "q": "2026-Q3",
   "e": "meta",
   "c": "fechado",
   "t": "Muse Spark 1.1 · Meta Model API",
   "d": "A 9 jul: melhor em uso de ferramentas, do computador e em código; abre a API de modelos da Meta.",
   "u": "https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/"
  },
  {
   "q": "2026-Q3",
   "e": "xai",
   "c": "fechado",
   "t": "Grok 4.5",
   "d": "A 22 jul chega à app, à web e ao X.",
   "u": "https://x.ai/news/grok-4-5-everywhere"
  },
  {
   "q": "2026-Q3",
   "e": "xai",
   "c": "fechado",
   "t": "Grok 4.7",
   "d": "A 21 set: contexto de 500 mil tokens, ao mesmo preço do 4.6. Chega primeiro à API e a ferramentas de código, depois à app."
  },
  {
   "q": "2026-Q3",
   "e": "deepseek",
   "c": "aberto",
   "t": "DeepSeek-V4-Pro · V4.1-Flash",
   "d": "V4-Pro em versão final a 13 ago; V4.1-Flash, com visão, a 10 set.",
   "u": "https://api-docs.deepseek.com/news/news260813/"
  },
  {
   "q": "2026-Q3",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen3.8",
   "d": "Primeira vez que um modelo de classe Qwen-Max sai em aberto (12 e 14 ago). Controlo de esforço de raciocínio por parâmetro."
  },
  {
   "q": "2026-Q4",
   "e": "openai",
   "c": "chatbot",
   "t": "GPT-6 para todos",
   "d": "A 7 out o GPT-6 chega a todos os utilizadores do ChatGPT, incluindo o plano gratuito.",
   "u": "https://openai.com/index/gpt-6-for-everyone/"
  },
  {
   "q": "2026-Q4",
   "e": "openai",
   "c": "chatbot",
   "t": "GPTs deixam de funcionar",
   "d": "A 11 dez. Quem os usa deve migrá-los para plugins antes dessa data.",
   "u": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
  },
  {
   "q": "2026-Q4",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-6.1 Terra",
   "d": "A 26 out: mais rápido e a metade do preço, forte em uso do computador. Planos pagos, no ChatGPT Work e no Codex.",
   "u": "https://x.com/OpenAI/status/2114780711664398349"
  },
  {
   "q": "2026-Q4",
   "e": "openai",
   "c": "chatbot",
   "t": "Empresas no ChatGPT · Wallet",
   "d": "A 10 nov, perfis de empresas e agentes para negócios; a 13 nov, a Wallet deixa os agentes pagar sem verem o cartão (Pro, EUA, acesso limitado).",
   "u": "https://openai.com/index/introducing-businesses-chatgpt/"
  },
  {
   "q": "2026-Q4",
   "e": "openai",
   "c": "fechado",
   "t": "GPT-6.2 Astra e Sol",
   "d": "A 17 nov: o Astra é o novo modelo de topo; o Sol, o modelo eficiente para o dia a dia. Planos pagos, no ChatGPT Work e no Codex, ainda não no chat.",
   "u": "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
  },
  {
   "q": "2026-Q4",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Haiku 5.5",
   "d": "A 7 out: o modelo rápido e barato da família 5.5, com contexto de 1 milhão de tokens.",
   "u": "https://www.anthropic.com/system-cards"
  },
  {
   "q": "2026-Q4",
   "e": "anthropic",
   "c": "fechado",
   "t": "Claude Fable 5.2",
   "d": "A 9 nov: o modelo mais capaz da Anthropic para trabalho técnico, mais rápido e mais barato que o 5.1. O Mythos 5.2 fica reservado a organizações verificadas de ciências da vida e cibersegurança.",
   "u": "https://www.anthropic.com/claude-fable-and-mythos-5-2"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "chatbot",
   "t": "Gems retirados",
   "d": "A partir de novembro nas contas pessoais; no Workspace, março 2027 (empresas) e junho 2027 (ensino).",
   "u": "https://blog.google/products-and-platforms/products/gemini/automate-tasks-with-skills/"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 4 Argon e Carbon",
   "d": "O Argon chega à app Gemini a 13 out; o Carbon, também de raciocínio longo, fica disponível a 10 nov.",
   "u": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 4 Hydrogen",
   "d": "A 12 nov: o modelo rápido da geração 4, para o dia a dia e agentes. Chega a todos na app Gemini e na Pesquisa Google.",
   "u": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Gemini 4 Live · Live Translate",
   "d": "A 2 dez: voz em tempo real mais rápida na app Gemini. O Live Translate traduz a fala em mais de 70 línguas, no Google Tradutor e no Meet.",
   "u": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "fechado",
   "t": "Nano Banana 3",
   "d": "A 8 dez: novo modelo de imagem na app Gemini, com edição objeto a objeto e fundos transparentes. As imagens levam a marca SynthID e credenciais C2PA.",
   "u": "https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/"
  },
  {
   "q": "2026-Q4",
   "e": "google",
   "c": "aberto",
   "t": "MedGemma 2",
   "d": "A 3 dez, sobre o Gemma 4: um 26B (MoE) e um E4B que corre no telemóvel. Consulta o processo clínico em FHIR, calcula scores clínicos e cita orientações. Pesos abertos, para quem desenvolve: não vem aprovado para uso clínico.",
   "u": "https://blog.google/innovation-and-ai/technology/health/medgemma-2/"
  },
  {
   "q": "2026-Q4",
   "e": "microsoft",
   "c": "chatbot",
   "t": "Autopilot e Workspaces para todos",
   "d": "Lançados aos Insiders em outubro, chegam a todos em novembro, com projetos e um plugin jurídico no Word.",
   "u": "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--october-2026/4568528"
  },
  {
   "q": "2026-Q4",
   "e": "meta",
   "c": "fechado",
   "t": "Muse Wonder",
   "d": "A 12 out: os primeiros modelos de fronteira da Meta, Wonder e Wonder Full, pensados para agentes. Por API e no Muse Code.",
   "u": "https://about.fb.com/news/2026/10/introducing-muse-wonder-models/"
  },
  {
   "q": "2026-Q4",
   "e": "meta",
   "c": "chatbot",
   "t": "Muse chega à UE",
   "d": "A 7 dez: o Muse, agente pessoal da Meta lançado nos EUA a 8 set, fica disponível na UE, na app e na web, para maiores de 18 anos.",
   "u": "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/"
  },
  {
   "q": "2026-Q4",
   "e": "mistral",
   "c": "aberto",
   "t": "Mistral Large 4",
   "d": "Pré-visualização a 6 out; pesos abertos no fim de outubro. Treinado em centros de dados europeus.",
   "u": "https://mistral.ai/news/mistral-large-4/"
  },
  {
   "q": "2026-Q4",
   "e": "alibaba",
   "c": "aberto",
   "t": "Qwen4-35B-A3B",
   "d": "A 4 dez: o primeiro Qwen4 de pesos abertos, sob Apache 2.0. Multimodal (texto, imagem e vídeo), com contexto de 1 milhão de tokens. O topo de gama, Qwen4-Max, fica só por API.",
   "u": "https://huggingface.co/blog/qwen4"
  }
 ],
 "hoje": [
  {
   "id": "chatgpt",
   "chatbot": "ChatGPT",
   "empresa": "OpenAI",
   "gratuito": {
    "pt": "GPT-5.6 Luna. As notas de versão de 07/10/2026 dizem GPT-6 Luna; os artigos de ajuda mais recentes dizem GPT-5.6 Luna.",
    "en": "GPT-5.6 Luna. The release notes of 07/10/2026 say GPT-6 Luna; the newer help articles say GPT-5.6 Luna."
   },
   "pago": {
    "pt": "Plus: GPT-6.2, a chegar desde 23/11/2026. Pro: também GPT-6 Pro.",
    "en": "Plus: GPT-6.2, rolling out since 23/11/2026. Pro: also GPT-6 Pro."
   },
   "escolher": {
    "pt": "Gratuito não: só há o botão «Pensar», e a app pode passar sozinha a um nível superior (visto numa conta gratuita, 09/12/2026). Pagos sim.",
    "en": "Free: no. There is only the «Think» button, and the app can move to a higher level on its own (seen on a free account, 09/12/2026). Paid: yes."
   },
   "slide": {
    "pt": "Gratuito: GPT-5.6 Luna. Plus: GPT-6.2. Só os planos pagos escolhem o modelo.",
    "en": "Free: GPT-5.6 Luna. Plus: GPT-6.2. Only paid plans can choose the model."
   },
   "fontes": [
    {
     "url": "https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt",
     "quote": "Free and Go users receive GPT-5.6 Luna and do not have access to GPT-5.6 Sol."
    },
    {
     "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
     "quote": "We’re rolling out a version of GPT-6.2, optimized for the chat tab, for Plus, Pro, Business and Enterprise tiers."
    }
   ],
   "checked": "2026-12-09"
  },
  {
   "id": "gemini",
   "chatbot": "Gemini",
   "empresa": "Google",
   "gratuito": {
    "pt": "Auto: Gemini 4 Hydrogen ou um modelo rápido sem nome, escolhido pela app.",
    "en": "Auto: Gemini 4 Hydrogen or an unnamed fast model, chosen by the app."
   },
   "pago": {
    "pt": "AI Pro: Hydrogen e Gemini 4 Neon. Ultra: também Gemini 4 Carbon.",
    "en": "AI Pro: Hydrogen and Gemini 4 Neon. Ultra: also Gemini 4 Carbon."
   },
   "escolher": {
    "pt": "Gratuito só Auto: Hydrogen, Neon e Carbon aparecem no seletor, com cadeado (visto numa conta gratuita, 09/12/2026). Pagos sim.",
    "en": "Free: Auto only. Hydrogen, Neon and Carbon show in the selector, locked (seen on a free account, 09/12/2026). Paid: yes."
   },
   "slide": {
    "pt": "Gratuito: Gemini 4 Hydrogen (Auto). AI Pro: também Gemini 4 Neon. Ultra: Carbon.",
    "en": "Free: Gemini 4 Hydrogen (Auto). AI Pro: also Gemini 4 Neon. Ultra: Carbon."
   },
   "fontes": [
    {
     "url": "https://support.google.com/gemini/answer/18648722",
     "quote": "When you use Auto, Gemini will select Hydrogen or a fast, lightweight model, as well as the appropriate thinking level for each prompt, while conserving your usage."
    },
    {
     "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
     "quote": "If you’re a Google AI Pro or Ultra subscriber, you can select Gemini 4 Neon from the model drop-down in the Gemini app."
    }
   ],
   "checked": "2026-12-09"
  },
  {
   "id": "copilot",
   "chatbot": "Copilot",
   "empresa": "Microsoft",
   "gratuito": {
    "pt": "Não encontrado em fonte oficial. Uma página de ajuda sem data diz GPT-5 no modo Smart.",
    "en": "Not found in an official source. An undated help page says GPT-5 in Smart mode."
   },
   "pago": {
    "pt": "Não encontrado em fonte oficial.",
    "en": "Not found in an official source."
   },
   "escolher": {
    "pt": "Não: escolhe-se o modo (Auto, Quick Response, Think Deeper) e o nome do modelo não aparece no ecrã (visto numa conta gratuita, 09/12/2026).",
    "en": "No. You choose a mode (Auto, Quick Response, Think Deeper) and the model name is not on screen (seen on a free account, 09/12/2026)."
   },
   "slide": {
    "pt": "Escolhe-se o modo, não o modelo. O modelo não aparece no ecrã nem em fonte oficial.",
    "en": "You choose a mode, not a model. The model is not on screen or in an official source."
   },
   "fontes": [
    {
     "url": "https://support.microsoft.com/en-us/Microsoft-Copilot/conversation-modes-in-microsoft-copilot",
     "quote": "Smart mode is powered by GPT-5, giving you Copilot's most advanced reasoning and conversation abilities."
    }
   ],
   "checked": "2026-12-09"
  },
  {
   "id": "claude",
   "chatbot": "Claude",
   "empresa": "Anthropic",
   "gratuito": {
    "pt": "Sonnet 5.5 por omissão, com esforço Médio. Também Haiku 5.5 e Sonnet 5 (visto numa conta gratuita, 09/12/2026).",
    "en": "Sonnet 5.5 by default, with Medium effort. Also Haiku 5.5 and Sonnet 5 (seen on a free account, 09/12/2026)."
   },
   "pago": {
    "pt": "Pro: também Opus 5.5. Fable 5.2 com limites próprios.",
    "en": "Pro: also Opus 5.5. Fable 5.2 with its own limits."
   },
   "escolher": {
    "pt": "Sim, também no gratuito: Sonnet 5.5, Haiku 5.5 e Sonnet 5. Os outros pedem upgrade (visto numa conta gratuita, 09/12/2026).",
    "en": "Yes, also on the free plan: Sonnet 5.5, Haiku 5.5 and Sonnet 5. The others ask for an upgrade (seen on a free account, 09/12/2026)."
   },
   "slide": {
    "pt": "Gratuito: Sonnet 5.5 por omissão, também Haiku 5.5. Pro: Opus 5.5. Todos escolhem o modelo.",
    "en": "Free: Sonnet 5.5 by default, also Haiku 5.5. Pro: Opus 5.5. Everyone can choose the model."
   },
   "fontes": [
    {
     "url": "https://claude.com/pricing",
     "quote": "Fable | … | No | Usage credits | 50% of weekly limits* | 50% of weekly limits*"
    },
    {
     "url": "https://support.claude.com/en/articles/18537562",
     "quote": "As of December 8, 2026, you can no longer select Sonnet 4.6 in the model selector in Claude."
    }
   ],
   "checked": "2026-12-09"
  },
  {
   "id": "vibe",
   "chatbot": "Vibe",
   "formerly": "Le Chat",
   "empresa": "Mistral",
   "gratuito": {
    "pt": "Não encontrado em fonte oficial. A Mistral diz só «o modelo mais recente».",
    "en": "Not found in an official source. Mistral only says «the latest model»."
   },
   "pago": {
    "pt": "Não encontrado em fonte oficial. O Mistral Medium 3.5 passou a modelo por omissão a 22/05/2026.",
    "en": "Not found in an official source. Mistral Medium 3.5 became the default model on 22/05/2026."
   },
   "escolher": {
    "pt": "Gratuito não: escolhe-se o modo (Rápido ou Refletir) e o nome do modelo não aparece no ecrã (visto numa conta gratuita, 09/12/2026). No Vibe Code escolhe-se o modelo.",
    "en": "Free: no. You choose a mode (Fast or Think) and the model name is not on screen (seen on a free account, 09/12/2026). In Vibe Code you choose the model."
   },
   "slide": {
    "pt": "Escolhe-se o modo (Rápido ou Refletir), não o modelo. A Mistral só diz «o mais recente».",
    "en": "You choose a mode (Fast or Think), not a model. Mistral only says «the latest»."
   },
   "fontes": [
    {
     "url": "https://help.mistral.ai/en/articles/347391",
     "quote": "In Vibe Work, you use the latest model by default."
    },
    {
     "url": "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5/",
     "quote": "our new default model in Mistral Vibe and Le Chat"
    }
   ],
   "checked": "2026-12-09"
  }
 ]
};
