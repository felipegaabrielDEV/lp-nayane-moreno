# 🦷 Dra. Nayane Moreno — Landing Page | Ortodontia em Aracaju

> 🚧 **Prévia no ar, ainda fora do Google.** Endereço: **https://dranayanemorenoortodontia.com.br**. A página segue com `noindex, nofollow` até a aprovação final; só sai no lançamento.
>
> ✅ **Site aprovado pelo Felipe em 24/11/2026.** Prévia 2 publicada no endereço oficial: formulário antes do WhatsApp, aviso de cookies, Google Tag Manager, política de privacidade e 404. Ver "Prévia 2".

Landing page da **Dra. Nayane Moreno**, Cirurgiã-Dentista (CRO-SE 2301) em Aracaju/SE, focada em **Ortodontia**: captar pessoas interessadas em colocar aparelho e levá-las a agendar a avaliação pelo WhatsApp.

---

## 📋 Sobre o projeto

- **Posicionamento:** "Dra. Nayane Moreno — Ortodontia em Aracaju". O site é só de Ortodontia.
- **Tratamentos:** aparelho metálico e aparelho de porcelana. **Alinhador: a Dra. informou em 12/11/2026 que não trabalha com alinhadores** (removido do site).
- **Formas de atendimento:** convênio (SulAmérica e Amil) e particular.
- **Conversão:** todos os botões levam ao WhatsApp, com mensagem pronta por origem.
- **Referências internas:** a estrutura e a engenharia seguem as LPs da Nutri Anna Waleska e da VALLENCI Salas; identidade, textos e imagens são próprios.

---

## 🌐 Domínio e publicação

| Item | Situação |
|---|---|
| **Endereço oficial** | `dranayanemorenoortodontia.com.br` (o `www` redireciona para ele) |
| **Hospedagem** | GitHub Pages, gratuita, com HTTPS forçado |
| **Arquivo `CNAME`** | Na raiz do repositório; liga o site ao domínio. Não apague |
| **Registro** | Registro.br, em nome da Dra. Nayane (titular); a gestão técnica fica com o desenvolvedor |
| **DNS** | Zona do Registro.br: 4 registros `A` para o GitHub Pages e `CNAME` do `www` para `felipegaabrieldev.github.io` |
| **Validade** | 1 ano, até **18/11/2027**. Renovar no Registro.br antes do vencimento |
| **Site da mentoria** | Domínio separado (`dranayanemoreno.com.br`), não foi alterado |

Dados de acesso, CPF e pedidos ficam fora deste repositório.

---

## ✨ Seções

| Seção | Destaques |
|---|---|
| **Menu** | Fixo, com nome e CRO sempre visíveis; menu de tela cheia no celular (fecha com `Esc` ou ao tocar num link) |
| **Topo** | Título, foto em moldura de arco, cartão com CRO, três números de destaque e faixa com seis cartões (os de Evolução e Depoimento rolam até a seção) |
| **Para quem é** | Seis situações em cartões com foto. Fotos ilustrativas geradas por IA, com a nota "Imagens ilustrativas" (`assets/situacoes/`) |
| **Aparelhos** | Dois cartões (metálico e porcelana) com foto ilustrativa, características e botão próprio |
| **Evolução e depoimento** | Caso em andamento (fotos de antes e atual) e vídeo de relato, com autorizações de imagem feitas pela Dra. |
| **Convênios e particular** | Lado a lado: planos atendidos e atendimento particular |
| **Como funciona** | Cinco etapas, do WhatsApp ao acompanhamento, e citação da Dra. Nayane |
| **Sobre** | Formação, trajetória e história pessoal ligada à ortodontia, com cartões de credenciais |
| **Atendimento** | Fotos da Dra. atendendo (grade no computador, carrossel no celular), com visualização ampliada |
| **Consultório** | Galeria com as fotos do consultório (setas, deslize e teclado) |
| **Como chegar** | Endereço, horário e botões que abrem o **perfil da Dra. no Google Maps** |
| **Avaliações do Google** | Widget do Elfsight (4,9 de 5, 202 avaliações em 21/11/2026), liberado pela Dra.; carrega ao chegar perto da seção; ver pendências |
| **Perguntas frequentes** | Perguntas em acordeão acessível |
| **Chamada final e rodapé** | Contato, localização, horário e identificação profissional |

---

## 🎨 Identidade visual

Segue o **Manual de Identidade Visual** da marca (nov/2026). As cores foram conferidas nos pixels da logomarca enviada.

| Cor | Hex | Uso |
|---|---|---|
| Verde da marca | `#16AD8E` | Logo, destaques, ícones e detalhes |
| Cinza da marca | `#8C8C8C` | "MORENO", fio do aparelho e textos de apoio |
| Verde dos botões | `#0F7A64` | Botões (contraste AA com texto branco) |
| Verde escuro | `#0F3F36` | Faixa do topo, seção "Como funciona" e chamada final |
| Verde claro | `#E8F6F1` | Fundos de detalhe |
| Fundo suave | `#F7F9F8` | Seções alternadas com o branco |
| Texto | `#303B39` | Títulos e textos |

Tipografia: **Montserrat** em todo o site, com o contraste de pesos da logo (forte em "NAYANE", leve em "MORENO"): títulos em 600 e o trecho em destaque em 300, no verde da marca.

Detalhe próprio do site: o **fio do aparelho com o bráquete verde**, tirado da logo. Logomarca em `assets/marca/` (ícone, versão completa e favicon, com fundo transparente).

---

## 🛠️ Tecnologias e estrutura

HTML, CSS e JavaScript puros, sem framework nem build, publicados pelo GitHub Pages.

```
├── index.html          # Estrutura e conteúdo de todas as seções
├── styles.css          # Identidade, layout responsivo e animações (tokens no :root)
├── script.js           # Menu, WhatsApp, FAQ, galerias, visualização ampliada e revelar ao rolar
├── CNAME               # Domínio personalizado do GitHub Pages
├── lead-form.js        # Formulário antes do WhatsApp
├── rastreio.js         # Origem da visita (Meta, Google Ads, bio, perfil, direto) e links rastreáveis da Tintim
├── eventos.js          # Eventos para o Google Tag Manager (window.nayaneTrack)
├── consent.js          # Aviso de cookies (LGPD) e Modo de Consentimento do Google
├── politica-de-privacidade.html  # noindex; responsável pelos dados: a empresa do consultório (CNPJ)
├── 404.html            # Página de erro, com <base href="/">
├── robots.txt          # Libera os rastreadores e aponta o sitemap
├── sitemap.xml         # Só a página principal
├── links/              # Página de links da bio do Instagram (index.html, CSS embutido, sem cookies)
├── ferramentas/        # gerar-previa-privada.py (HTML único offline) e gerar-cartao.js (imagem de compartilhamento)
└── assets/
    ├── marca/          # Logomarca (ícone, completa e favicon)
    ├── links/          # Fotos recortadas da página de links (topo e cartões), tiradas das fotos reais do consultório
    ├── profissional/   # Fotos da Dra. Nayane (WebP)
    ├── atendimento/    # Fotos de atendimento
    ├── consultorio/    # Fotos do consultório (WebP)
    ├── situacoes/      # Fotos ilustrativas de "Para quem é"
    ├── aparelhos/      # Fotos ilustrativas dos aparelhos
    ├── casos/          # Antes e atual do caso e vídeo de depoimento
    ├── convenios/      # Logos dos convênios
    └── compartilhar/   # Imagem que aparece quando o link é compartilhado (WhatsApp, redes)
```

**Onde mexer:**
- Número do WhatsApp: `<meta name="whatsapp-number">` no `<head>` (só dígitos, com 55 e DDD).
- Mensagem de cada botão: objeto `mensagens` em `script.js`, pela origem (`data-wa-origin`).
- Cores e fontes: tokens no início de `styles.css`.
- Avaliações: ID do widget no bloco "Avaliações do Google" do `script.js` (conta Elfsight só da Nayane; não reutilizar o ID de outro cliente). Cores, idioma e filtros ficam no painel do Elfsight, sem novo envio de código.
- Imagem de compartilhamento: `ferramentas/cartao-compartilhar.html` (modelo) e `node ferramentas/gerar-cartao.js` (gera a imagem). Ao trocar, salvar com **outro nome de arquivo** e atualizar `og:image` e `twitter:image`: o WhatsApp guarda a prévia antiga.
- Lançamento: remover `<meta name="robots" content="noindex, nofollow">` do `<head>` só com a aprovação final.

---

## 📱 Responsividade, acessibilidade e performance

- Testado em `320` · `375` · `390` · `430` · `768` · `1024` · `1366` · `1920` px, sem rolagem horizontal.
- Foco visível, link "Pular para o conteúdo", FAQ com `aria-expanded`, áreas de toque de 44 px ou mais.
- Animações desligadas com `prefers-reduced-motion`.
- Imagens em WebP com dimensões declaradas e `loading="lazy"` fora do topo; foto do topo com `preload`.

---

## 🚀 Como rodar localmente

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

---

## 🕓 Histórico de entregas

- **Identidade e estrutura:** logomarca, cores e tipografia do manual da marca; seções completas.
- **Conteúdo:** textos conferidos contra as respostas da Dra.; alinhador removido; faixa do topo com 6 cartões; antes e atual e depoimento em vídeo publicados com autorização.
- **Ajustes finais:** botão de prévia retirado do site; bloco de Avaliações preparado; botões "Como chegar" apontam para o perfil do Google Maps; espaçamento do bloco de convênios.
- **Avaliações do Google (21/11/2026):** widget do Elfsight (plano grátis, conta própria da Nayane) nas cores do site, liberado pela Dra.; carrega sozinho ao chegar perto da seção.
- **Convênio no formulário (24/11/2026):** a Dra. pediu que, ao marcar "Sim" em convênio, o formulário pergunte qual (a recepção já sabe de qual plano se trata). Feito, só com os quatro convênios atendidos (a opção "Outro" foi retirada por decisão da agência).
- **Site aprovado (24/11/2026):** o Felipe aprovou o site pronto, no grupo. A Dra. Nayane foi avisada do que foi feito (formulário, aviso de cookies, política de privacidade e medição) e de que faltava dizer quem responde pelos dados (a agência informou a empresa do consultório, com CNPJ). O lançamento (Google) fica para depois.
- **Imagem de compartilhamento (21/11/2026):** cartão 1200 × 630 com a foto da Dra., a logo e as cores do site. A Dra. escolheu esta entre duas opções; a versão com a logomarca fica guardada em `assets/compartilhar/` e `ferramentas/`.
- **Prévia 2 (aprovada pelo Felipe e publicada no endereço oficial):** formulário antes do WhatsApp, aviso de cookies com Modo de Consentimento, Google Tag Manager, eventos, avaliações do Google só com permissão, política de privacidade e página 404, em `/previa-2/` para aprovação.
- **Domínio:** `dranayanemorenoortodontia.com.br` no ar com HTTPS.
- **Documentação:** pasta da cliente no Drive reorganizada, com os questionários respondidos pela Dra., os estudos da agência e um mapa do projeto, "Leia primeiro" (ver "Documentação no Drive").
- **Inteligências no Drive (23/11/2026):** pasta "INTELIGÊNCIAS - META" na pasta da Nayane e modelo "INTELIGÊNCIAS - CLIENTES" para as próximas clientes (ver "Documentação no Drive").

---

## 🗂️ Documentação no Drive

O material estratégico fica no **Google Drive**, na pasta da Dra. Nayane, e **não** neste repositório (que é público). Aqui só está o que pode ser publicado. Os links do Drive também ficam de fora.

| Pasta | O que tem |
|---|---|
| **Construção do Site › Leia primeiro — Mapa do projeto** | Mapa da pasta, de onde cada documento veio e as pendências abertas. Comece por ele |
| **Respostas dos 4 arquivos** | Os 4 questionários respondidos pela Dra. (Profissional, Mercado, Persona e Concorrentes), organizados, com a etiqueta "No site hoje" em cada pergunta |
| **Construção do Site › Estudos** | Roteiro do site, notas internas da agência, pesquisa de mercado e manual de identidade visual |
| **Construção do Site › Confirmações** | Conferências com o desenvolvedor |
| **Fotos - SITE** | Fotos do consultório, do atendimento e das provas sociais, mais a logo |
| **Construção do Site › INTELIGÊNCIAS - META** | Rastreamento da Nayane: solicitação ao gestor de tráfego (com o que chegou e o que falta), passo a passo do GTM, regras de privacidade e checklist de validação. Versão de consulta do `docs/gtm-passo-a-passo.md` |
| **CLIENTES › INTELIGÊNCIAS - CLIENTES** | Os mesmos quatro documentos como modelo, sem dado de nenhuma cliente, com os campos a preencher em amarelo. Serve para as próximas clientes (a Júlia é a próxima) |

**Como a informação é pesada** (regra do `CLAUDE.md`), da que mais vale para a que menos vale: resposta da Dra. → fato documentado → hipótese → pendente → interno. Quando duas fontes se contradizem, aponta-se a contradição e pergunta-se; ninguém escolhe sozinho.

**Nunca entram neste repositório:** valores e condições comerciais, metas, orçamento de anúncios, nomes de concorrentes e qualquer análise sobre eles, dados de pacientes e links dos documentos do Drive.

---

## ✅ Prévia 2 (aprovada e publicada)

**Onde está:** no site oficial, https://dranayanemorenoortodontia.com.br (política em `/politica-de-privacidade.html`; a 404 aparece em qualquer endereço que não existe). Aprovada pelo Felipe e publicada; a pasta `/previa-2/` foi apagada. O site segue com `noindex` até o lançamento.

**O que tem**
- **Formulário antes do WhatsApp:** todo botão abre 4 perguntas do Roteiro (quem vai usar o aparelho, convênio, nome e WhatsApp). Se a pessoa marca "Sim" em convênio, aparece "Qual convênio?" (Amil, SulAmérica, Porto Seguro ou Petrobras), pedido da Dra. Nayane em 24/11/2026. O nome do convênio vai só na mensagem do WhatsApp, nunca ao rastreamento. Depois, o WhatsApp abre com a mensagem do botão e as respostas. Gaveta no celular, foco preso, `Esc` fecha, máscara de telefone com DDD, `data-clarity-mask`.
- **Aviso de cookies:** tudo negado por padrão; escolhas de Estatística, Marketing e Avaliações do Google; "Preferências de cookies" no rodapé e na política.
- **Google Tag Manager** (`GTM-PN2GHRMF`) com Modo de Consentimento. GA4, Meta Pixel e Clarity entram **pelo painel do GTM**, não no código: o passo a passo fica no Drive (INTELIGÊNCIAS - META), fora deste repositório público.
- **Eventos:** `generate_lead` (formulário enviado = **Lead**, a conversão dos botões) e `click_whatsapp` (= **Contact**), mais `form_open`, `form_start`, `form_error`, `section_view` e `consent_update`. Nome e telefone em texto aberto nunca vão ao `dataLayer`; o tipo de aparelho também não.
- **Auditoria do rastreamento (01/12/2026):** `docs/gtm-passo-a-passo.md` saiu do site público (a cópia segue no Drive); o `generate_lead` não leva mais o convênio; campanha, conjunto e anúncio (`utm_campaign`, `utm_content`, `utm_term`) acompanham o Lead; o telefone embaralhado só entra com consentimento de marketing.
- **Avaliações do Google:** só carregam com a permissão do aviso; sem ela, um quadro com o link para o Google.
- **Política de privacidade** (rascunho para revisão jurídica) e **página 404**.

- **Dados pessoais fora do rastreamento:** `perfil_paciente` e `ec_phone_sha256` saíram do `generate_lead`; o link "Abrir o WhatsApp de novo" não guarda mais nome e telefone no endereço; `gclid`, `gbraid` e `wbraid` marcam a origem Google Ads.

**Testes feitos:** 320 a 1920 px sem rolagem horizontal (com aviso e formulário abertos), teclado e foco, consentimento negado não carrega Elfsight, nome e telefone fora do `dataLayer`, nenhum erro de JavaScript.

**Falta para fechar o rastreamento:** o Felipe montar as tags no GTM (o contêiner publicado está vazio, conferido em 01/12/2026) e testar no modo Visualizar, já no endereço oficial (passo a passo no Drive).

**Fica para o lançamento:** tirar o `noindex` e enviar o `sitemap.xml` no Search Console (o `robots.txt` e o `sitemap.xml` já existem).

**Ainda fora da prévia 2:** mapa do Google incorporado no bloco do consultório.

---

## 🔗 Página de links da bio (em prévia)

**Onde fica:** `links/index.html` → https://dranayanemorenoortodontia.com.br/links/ (com `noindex`). Estrutura da página de links da Vallenci, com as cores e a fonte do site de Ortodontia.

**Os cinco caminhos, nesta ordem e com estes nomes (definidos pelo Felipe em 01/12/2026; a Mentoria entrou em seguida):**
1. **Atendimento Clínico** → WhatsApp do consultório pelo **link rastreável da Tintim** da origem da visita, com mensagem pronta
2. **Tratamento Ortodôntico** → este site, repassando as UTMs da visita (quem veio da bio chega com `utm_source=instagram&utm_medium=bio` e o formulário registra `instagram_bio`; quem veio do perfil do Google chega como `google_perfil`; quem abriu a página direto chega sem origem)
3. **Tratamento Miofuncional** → WhatsApp do consultório pelo link rastreável da Tintim, com mensagem pronta (a mensagem ainda diz "Método Miofuncional"). É só o botão: a página da Miofuncional é um projeto futuro, que a Dra. vai iniciar
4. **Mentoria para Dentistas** → https://dranayanemoreno.com.br/ (site de Mentoria da Dra., abre em outra aba). Só título e foto: o retrato recortado da Dra. vem do próprio site de Mentoria (`assets/links/mentoria.webp`, único tamanho disponível lá, 677 × 711 px); o círculo atrás dela foi trocado do verde daquele site para o verde da marca, sem tocar na imagem dela
5. **Nossa Localização** → o mesmo link do Google Maps deste site

Abaixo, o horário (o mesmo deste site) e o rodapé com nome, Cirurgiã-Dentista, CRO-SE 2301, política de privacidade e @dranayanemoreno. Sem cookies; a origem da visita vem da URL (`rastreio.js`).

**Exceção registrada:** este site continua só de Ortodontia. Atendimento Clínico e Tratamento Miofuncional aparecem **apenas como botões para o WhatsApp**, e a Mentoria **apenas como um botão para o site dela**, na página de links, por decisão do Felipe e da Dra. A mentoria continua sem página nem conteúdo neste site.

**Testes feitos (01/12/2026):** 320 a 1920 px sem rolagem horizontal, sem erros no console, todas as imagens e a Montserrat carregando, ordem e destinos dos quatro botões conferidos, cartão 2 chegando ao site com a origem `instagram_bio`.

**Desktop com cinco cartões (01/12/2026):** 2 + 2 e a Localização no tamanho de um cartão, centralizada embaixo (como na página da Vallenci). No celular, os cinco em coluna. A descrição do compartilhamento (og e twitter) ainda cita só os quatro serviços antigos; atualizar se o Felipe quiser a Mentoria ali.

**Animações de entrada (01/12/2026):** só movimento, sem mudar o visual. No computador (a partir de 720 px), uma sequência na entrada: foto, logo, frase, cartões 1 a 5, horário e rodapé (opacidade + 16 a 22 px de subida, 700 ms, `ease-out`, em cerca de 1,2 s no total, começando quando a foto do topo carrega). No celular, o topo aparece na entrada e o resto é revelado conforme entra na tela (`IntersectionObserver`, uma vez só por elemento). Sem JavaScript, com movimento reduzido no aparelho ou em navegador sem `IntersectionObserver`, tudo aparece normal. O hover dos cartões continua igual. Para mudar o tempo de um elemento no computador, mude o `data-rv` dele (atraso em ms) em `links/index.html`.

**Prévia ao compartilhar (01/12/2026):** cada URL tem as suas meta tags no próprio HTML. A bio (`/links/`) usa um cartão institucional, consultório + logo + CRO-SE 2301 (`assets/compartilhar/compartilhar-20261201-bio.jpg`, gerado por `node ferramentas/gerar-cartao.js bio`). O site de Ortodontia (`/`) continua com o cartão escolhido pela Dra. (`compartilhar-20261121-v2.jpg`). Atendimento Clínico e Método Miofuncional são botões para o WhatsApp, não têm URL própria; se um dia ganharem página, ela leva o próprio cartão. Ao trocar um cartão, salve com outro nome de arquivo (o WhatsApp guarda a prévia antiga).

**Refinamento visual (01/12/2026):** só o visual mudou, sem tocar em texto, destino ou ordem. Fundo em degradê de menta com manchas de luz verde (só CSS), foto do consultório em cartão arredondado com a logo numa placa que invade a foto, fotos dos cartões fundidas ao fundo por máscara, sombras em camadas, horário em cartão com selo de relógio e rodapé em faixa verde-escura. Só tons das cores oficiais do site. A foto do topo agora é uma `<img>` com texto alternativo.

---

## 🔎 Rastreio de origem com a Tintim (03/12/2026, na branch de trabalho; ainda não publicado no formulário do site)

**O problema:** com o site, o formulário abria o WhatsApp por `wa.me`, e a Tintim só rastreia conversas que passam por um link `tintim.link`. A origem se perdia. Os botões de WhatsApp da página de links também iam direto por `wa.me`.

**O que foi feito:** `rastreio.js` (carregado no site e na página de links) reconhece a origem da visita, guarda na sessão (`sessionStorage`: `nm_origin`, `nm_utm`, `nm_ids`) e, na hora de ir ao WhatsApp, usa o link da Tintim daquela origem. O `lead-form.js` e a página de links só pedem o endereço final a ele.

| Origem | Como é reconhecida (por prioridade) | Link da Tintim |
|---|---|---|
| Google Ads | `gclid`, `gbraid` ou `wbraid`; ou fonte Google + mídia paga | Google Ads — Ortodontia |
| Meta Ads | `tintim_fbid`; ou fonte do Meta (`fb`, `ig`, `an`, `msg`…) + mídia paga ou `fbclid` | Meta Ads — Ortodontia |
| Bio do Instagram | `utm_source=instagram` + `utm_medium=bio` | Instagram — Bio |
| Perfil do Google | `utm_source=google` + `utm_medium=perfil` | Perfil do Google |
| Sem origem | nenhuma das anteriores (inclui `fbclid` sozinho, que não prova anúncio) | Site — Origem não identificada |

- Visita nova com algum sinal substitui a anterior; navegar pelo site mantém a origem.
- Identificadores de clique (`gclid`, `fbclid`, `tintim_fbid`…) só são guardados e enviados **com o consentimento de marketing** e só seguem para o link da própria origem (o `fbclid` nunca vai num contato da bio, senão a Tintim o contaria como Meta Ads). Sem consentimento, o link certo continua sendo usado, só sem o identificador.
- **O pixel da Tintim não foi instalado**, de propósito: o script (`s.tintim.app/static/core/tintim-1.0.js`, lido em 03/12/2026) não envia nada à Tintim; ele grava cookies `tt_*` sem checar o aviso de cookies e só age em `<a>` com `tintim.link` que já existia na página, navegando na mesma aba. O nosso envio abre o link por JavaScript, que ele não enxerga. `rastreio.js` faz o mesmo serviço respeitando o consentimento.
- Os eventos do GTM (`generate_lead`, `click_whatsapp`) continuam iguais, sem dado pessoal. Nada novo vai para Meta ou Google. Não ligar a integração de eventos da Tintim com Meta/Google enquanto a conversão for contada pelo site.
- Se o `rastreio.js` não carregar, o formulário volta ao `wa.me` com a mensagem completa (nunca deixa de enviar).
- Se o navegador bloquear o armazenamento (`sessionStorage`/`localStorage`), a origem fica também em memória e vale até o envio do formulário.
- **`utm_term` fica fora do `dataLayer`:** no Google Ads (`utm_term={keyword}`) ele traz a busca da pessoa, que revela o tratamento de interesse. A Tintim continua recebendo todos os parâmetros pelo link (inclusive `utm_term` e `utm_id`).
- **Parâmetros oficiais da Tintim reconhecidos** (central de ajuda, 24/07/2026): Meta com `utm_source={{site_source_name}}`, `utm_medium={{placement}}`, `tintim_fbid={{ad.id}}_{{site_source_name}}_{{placement}}`; Google com o sufixo `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}&utm_id={creative}`.

**Verificado na Tintim em 03/12/2026 (3 requisições de teste ao link "origem não identificada", sem seguir o redirecionamento):** o link responde 302 para `api.whatsapp.com` no número do consultório; o `?text=` é respeitado e o texto volta idêntico, também com várias linhas, acentos e asteriscos; a Tintim insere no meio do texto um código invisível (cerca de 260 caracteres de largura zero) e não repassa UTM nem `gclid` ao WhatsApp; o endereço da Tintim grava um cookie próprio (`session`).

**Decisão (03/12/2026, pedida pela equipe): Opção A, a mensagem personalizada segue pelo link da Tintim.** O paciente preenche o formulário e o consultório recebe, na mensagem do WhatsApp, o texto do botão, quem vai usar o aparelho, o convênio, o nome e o WhatsApp (`ENVIAR_RESPOSTAS = true` em `rastreio.js`). Isso difere do documento do Felipe, que pedia para não mandar esses dados em "URLs de terceiros": foi comprovado que o texto passa pelo servidor da Tintim, e a política de privacidade passou a descrever esse caminho. **O Felipe ainda precisa ficar ciente dessa diferença antes da publicação.** Para reverter, `ENVIAR_RESPOSTAS = false` (a mensagem leva só o texto do botão) e ajustar a nota do formulário e a política.
- **Ordem das linhas:** `texto do botão · Quem vai usar · Convênio · Nome · WhatsApp`. A Tintim insere o código de rastreio invisível no **meio** do texto (posição ≈ tamanho ÷ 2, com folga de 1 caractere, medido em 03/12/2026); com nome e telefone por último, o código cai no texto fixo e os dados do paciente chegam limpos.
- **Nome:** sem caracteres de controle nem invisíveis (a validação usa o nome já limpo) e no máximo 80 letras (`maxlength` e trava no código), para o código da Tintim nunca cair dentro do nome.
- **Comprovado na Tintim real** (5 canais, dados fictícios, sem identificadores de clique falsos): 302 para o WhatsApp do consultório, mensagem devolvida idêntica à enviada (nome, telefone e convênio inteiros, com `&`, `#`, `%`, acentos), código inserido fora do nome e do telefone, UTMs não repassadas ao WhatsApp.

**Testes (03/12/2026):** 165 verificações automáticas (`node ferramentas/testar-tintim.js`, com o site servido em `http://127.0.0.1:8123`): 5 canais com e sem consentimento; as strings oficiais de parâmetros do Meta e do Google; mensagem completa e na ordem certa; nome com `& # % + '` e acentos; nome com caracteres invisíveis recusado; 816 combinações (17 botões × tamanhos de nome × perfis × convênios) com um único envio cada e o código da Tintim fora do nome e do telefone; celular (iPhone 13 emulado, por toque, campos com 16 px); pop-up bloqueado; navegador com armazenamento bloqueado; ausência de duplicação (1 `generate_lead` e 1 `click_whatsapp`); `dataLayer` sem nome, telefone, convênio, perfil nem busca do paciente; reserva sem rastreio.js; página de links. Mais 24 combinações de página × largura (320 a 1920 px) sem rolagem horizontal e sem erro de JavaScript, e a verificação dos 5 canais na Tintim real descrita acima. **Não validado:** o recebimento no painel da Tintim (origem e "Parâmetros da URL" por conversa), que exige o acesso do Felipe.

---

## ✅ Pendências de conteúdo

Conferência feita em 13/11/2026 contra os quatro documentos da cliente no Drive (Profissional, Persona, Mercado e Concorrentes), já respondidos pela Dra. Nayane. Cada item resolvido traz o documento e a pergunta de origem.

**Resolvidas pelas respostas da Dra.**
- [x] Tipos de aparelho (metálico e porcelana; sem alinhador), manutenções mensais, duração média de um ano e meio e fim do tratamento (Mercado, P02, P09 e P11)
- [x] Citação, endereço, horário, equipe, formação e números do topo (Profissional P01, P02, P13; Mercado P27)
- [x] Convênios: 4 logos mantidas por decisão da Dra., que tem parceria com as empresas (Petrobras e Porto Seguro são só de clínica geral, Mercado P19; o texto pede para confirmar a cobertura no WhatsApp)
- [x] **Autorizações de imagem** (fotos de atendimento, caso clínico e vídeo da mãe): a Dra. informou em nov/2026 que estão todas feitas; os documentos ficam com a clínica, fora deste repositório
- [x] **Antes e depois e depoimentos:** a Dra. respondeu que pode publicar; só preço é proibido (Mercado, P30)
- [x] Texto "Quem cuida do seu sorriso" e fotos ilustrativas dos aparelhos e de "Para quem é": aprovados pela Dra.
- [x] Faixa do topo com 6 cartões, aprovada em 12/11/2026; Evolução e Depoimento agora aparecem também no modo "ocultar pendências"

**Ainda abertas** (revisão de 19/11/2026)

*Com a Dra. Nayane*
- [x] **Avaliações do Google:** liberadas pela Dra. Nayane em 21/11/2026; widget no ar, carregando direto
- [ ] **Avaliações, norma do CFO:** conferir a norma vigente do CFO e do CRO-SE sobre exibir avaliações de pacientes (a autorização da Dra. não substitui)
- [x] **Avaliações, privacidade (LGPD):** o widget só carrega com a permissão do aviso de cookies e a política cita Google e Elfsight. No site oficial desde a publicação da prévia 2
- [ ] **Avaliações, Elfsight:** idioma em português confirmado (23/11/2026). Falta conferir no painel os filtros (nota mínima 4 e palavras ocultas como preço, melhor, rápido, resultado), a opção de ocultar a foto de quem avalia e que o widget está publicado. Plano grátis: 1.000 visualizações por mês e selo "Free Google Reviews Widget" (tirar o selo exige plano pago); conferir o que acontece ao passar do limite
- [ ] **Avaliações, texto dos clientes:** o Google mostra o que o paciente escreveu; se aparecer preço, "melhor" ou promessa de resultado, ocultar pelo filtro do Elfsight. Hoje aparece um nome de perfil não pessoal ("Vídeos Edificadores")
- [ ] **Convênios na ortodontia:** o topo e o bloco Convênios mostram 4 logos, mas a pergunta "Meu convênio cobre o aparelho?" cita só SulAmérica e Amil. Confirmar se Petrobras e Porto Seguro cobrem ortodontia e ajustar o texto
- [ ] **Idade mínima da ortodontia:** o site diz 11 anos (Profissional, P10), mas o Persona diz "acima de 12" (P02)
- [ ] **Copy do topo:** "sorriso dos sonhos, sem passar anos usando aparelho?" pode ser lida como promessa de prazo. Alternativa proposta: "Aparelho metálico ou de porcelana: qual combina com você?"
- [ ] **"Ortopedia Facial" na logo do rodapé:** a logo completa (`assets/marca/logo-completa.png`) traz "Ortodontia & Ortopedia Facial". Confirmar o registro no CRO-SE; se não houver, o rodapé usa só o ícone
- [ ] **Foto do diploma e dos certificados** (a Dra. perguntou o que é preciso e ainda não enviou)
- [ ] **Autorização escrita das operadoras** para as logos dos convênios, se a Dra. tiver
- [x] **Política de privacidade, quem responde pelos dados:** a empresa do consultório, CNPJ 28.971.129/0001-66 (informado pela agência em 24/11/2026). A política identifica a empresa pelo CNPJ e pelo consultório
- [ ] **Política de privacidade, razão social:** a política ainda não traz o nome (razão social) da empresa, só o CNPJ. Acrescentar se a Dra. quiser
- [ ] **Resultado sem promessa:** a Dra. quer destacar o resultado do tratamento; combinar como mostrar a evolução sem prometer resultado (regra de publicidade odontológica)

*Com o gestor de tráfego*
- [x] **Códigos de rastreamento:** recebidos em 23/11/2026 (GTM, GA4, Meta Pixel e Clarity). GTM instalado no site oficial; os outros entram pelo painel do GTM
- [x] **"Botões como lead":** resolvido. Todo botão abre o formulário, e o envio (`generate_lead`) é o Lead; o clique para o WhatsApp é Contact
- [x] **Site aprovado pelo Felipe** em 24/11/2026. Ele disse que alinha o restante com a agência; as quatro tarefas abaixo seguem em aberto até ele confirmar
- [ ] **Montar o painel do GTM** seguindo o passo a passo do Drive (INTELIGÊNCIAS - META), já com as regras do projeto (Meta e Google Ads só com o nome do evento e o `event_id`; `utm_campaign` sem nome de tratamento; Google Signals e autoConfig do Pixel desligados), e testar no modo Visualizar na prévia 2
- [ ] **Token da Conversions API da Meta:** o guia avisa que foi compartilhado antes. Revogar e gerar outro, guardado só no servidor
- [ ] **Google Ads:** ID e rótulo da conversão ("a definir" no guia)
- [x] **Tintim, links por origem:** recebidos do Felipe e aplicados em `rastreio.js` (03/12/2026)
- [x] **Tintim, nome, telefone e respostas na mensagem:** Opção A implementada em 03/12/2026 (ver "Rastreio de origem com a Tintim"), na branch de trabalho
- [ ] **Validação final e publicação do formulário** (Felipe): conferir a prévia, ficar ciente de que o texto do formulário passa pelo endereço da Tintim (o documento original pedia o contrário) e liberar a publicação na `main`
- [ ] **Tintim, guarda dos dados** (Felipe, com o suporte da Tintim): confirmar por quanto tempo e onde a Tintim guarda o texto da mensagem e os dados de origem, e se atua como operadora do consultório; depois atualizar os itens 5 e 7 da política de privacidade (hoje dizem que isso será confirmado)
- [ ] **Política de privacidade:** revisão jurídica do texto novo sobre a Tintim (a política já é rascunho para revisão)
- [ ] **Conversões em duplicidade** (Felipe): manter uma única fonte. Hoje a conversão sai do site (GTM, com `event_id`). Não ligar a integração de eventos da Tintim com Meta e Google (token da API de Conversões, disparo automático para o Google Ads) sem antes tirar o mesmo evento do GTM
- [ ] **Tintim, teste de ponta a ponta:** o Felipe conferir no painel (Conversas > detalhes > "Parâmetros da URL") uma conversa de teste de cada canal e que o nome do link aparece certo
- [ ] **Meta Ads (Felipe):** no anúncio, Rastreamento > Parâmetros de URL, colar a string oficial da Tintim (acima); destino = o site, não `wa.me`. Passo a passo com conferência no checklist do Felipe (Drive)
- [ ] **Google Ads (Felipe):** Administração > Configurações da conta > Acompanhamento: auto-tagging ligado e o sufixo de URL final oficial (acima); conferir se nada no nível de campanha, grupo ou anúncio sobrescreve
- [ ] **Perfil do Google:** o campo "site" apontar para `/links/?utm_source=google&utm_medium=perfil`. Os botões nativos de WhatsApp e ligar do perfil e o botão de contato do Instagram não passam pela Tintim
- [ ] **Tintim, conversas de teste:** 3 cliques de teste automatizados em 03/12/2026 no link "origem não identificada" (UTM `teste-automatizado`); podem ser ignorados no painel
- [x] **Search Console, registro TXT:** adicionado no DNS do Registro.br em 23/11/2026, sem mexer nos registros do site
- [ ] **Search Console, verificação:** o Felipe clicar em Verificar em search.google.com/search-console, na propriedade de Domínio (previsto para 24/11/2026). Alternativa, se falhar: meta tag de verificação no site

*Página de links da bio*
- [ ] **Aprovação da prévia** pelo Felipe e pela Dra.; depois, colocar https://dranayanemorenoortodontia.com.br/links/ na bio do Instagram
- [ ] **WhatsApp de Atendimento Clínico e de Tratamento Miofuncional:** os dois usam o número do consultório (o mesmo deste site). Confirmar se é esse mesmo ou se algum tem outro número
- [ ] **Textos dos cartões e mensagens do WhatsApp:** primeira versão escrita sem prometer nada; a Dra. aprova
- [ ] **Foto do Tratamento Miofuncional:** não há foto real; o cartão usa o símbolo da logo até chegar uma
- [ ] **Nome da Miofuncional:** o cartão passou de "Método Miofuncional" para "Tratamento Miofuncional" a pedido (01/12/2026). Ainda aparece "método" na mensagem pronta do WhatsApp e na descrição do compartilhamento; o projeto prefere "protocolo" a "método" até a norma do CRO-SE ser conferida. Confirmar com a Dra. e o Felipe se trocam também
- [ ] **Logo para o topo:** a atual tem 520 px; pedir a versão vetorial (mesma pendência da cor oficial, abaixo)

*Com a agência*
- [ ] **Cor oficial da marca:** o manual de identidade estima o verde em `#49B89F`; o site usa `#16AD8E`, conferido nos pixels da logo. Definir uma só e pedir o arquivo vetorial da logo
- [ ] **Norma do CRO-SE por escrito**, se o Felipe preferir não depender só da resposta da Dra.
- [ ] **No lançamento:** tirar o `noindex`, avaliar o bairro (São José) no título da página e corrigir endereço e descrição nos cadastros antigos (Facebook e diretórios ainda mostram outro endereço)
- [ ] **Google Meu Negócio:** é administrado pela Dra.; no lançamento, pedir acesso (ou combinar que ela atualize) para corrigir endereço, horário e convênios

**Fora do site, por decisão registrada**
- Alinhador transparente: a Dra. não trabalha com ele (Mercado, P09)
- Mentoria: tem site próprio e não entra (Profissional, P25; Persona, P26)
- Preços, bônus de aparelho e condições de pagamento: informação interna, não vai ao site (Mercado, P15 e P30; Persona, P15 e P18)
- Estacionamento: a reclamação mais comum dos pacientes é não ter onde estacionar (Persona, P24), então o site não promete vaga

---

## 👤 Autor

Desenvolvido por **[Felipe Gabriel](https://github.com/felipegaabrieldev)**.

## 📄 Licença

Este repositório documenta um projeto de cliente real. O código pode ser usado como referência de portfólio; imagens, marca, textos e identidade visual pertencem à **Dra. Nayane Moreno** e não devem ser reutilizados sem autorização.
