/* ==========================================================================
   Origem da visita + links rastreáveis da Tintim
   Usado pelo site de Ortodontia (lead-form.js) e pela página de links da bio (links/index.html).

   O QUE FAZ
   1. Na chegada, reconhece de onde a pessoa veio e guarda na sessão do navegador (sessionStorage):
        nm_origin  meta_ads · google_ads · instagram_bio · google_perfil   (vazio = direto)
        nm_utm     utm_source, utm_medium, utm_campaign, utm_content, utm_term
        nm_ids     identificadores de clique do anúncio (só com consentimento de marketing)
   2. Na hora de ir ao WhatsApp, escolhe o link rastreável da Tintim daquela origem e acrescenta os
      parâmetros da visita. É isso que a Tintim usa para dizer de onde veio a conversa.

   POR QUE NÃO USAMOS O PIXEL DA TINTIM
   O pixel (s.tintim.app/static/core/tintim-1.0.js, lido em 03/12/2026) não envia nada para a Tintim: ele grava
   cookies "tt_*" (sem checar o aviso de cookies) e, no clique de um <a> com "tintim.link" no href que já existia
   quando ele carregou, acrescenta esses parâmetros ao link e navega NA MESMA ABA. O nosso envio abre o link por
   JavaScript (window.open), que o pixel não enxerga. Esta rotina faz o mesmo serviço, respeitando o aviso de
   cookies e sem mudar a aba. Se um dia a Tintim exigir o pixel, ele convive com este arquivo (os parâmetros
   repetidos não atrapalham), mas só deve carregar com o consentimento de marketing.

   REGRAS DE ORIGEM (ordem de prioridade; o fbclid sozinho NUNCA prova anúncio, pois o Instagram o põe até em link orgânico)
     gclid, gbraid ou wbraid  → google_ads
     tintim_fbid              → meta_ads
     utm_source=instagram + utm_medium=bio                  → instagram_bio
     utm_source=google + utm_medium=perfil                  → google_perfil
     fonte do Meta (fb, ig, an, msg…) + mídia paga ou fbclid → meta_ads
     fonte Google + mídia paga                              → google_ads
     nada disso                                             → direto
   Visita nova com algum sinal substitui a anterior (não mistura origens). Navegar pelo site, sem sinal novo, mantém a origem.

   PRIVACIDADE
   - O que vai ao link da Tintim: a origem (campanha, conjunto, anúncio) e, só com consentimento de marketing, o
     identificador do clique do anúncio. Cada identificador só segue para o link da sua própria origem: o fbclid
     nunca vai num contato da bio, senão a Tintim o contaria como Meta Ads.
   - Nome, telefone e respostas do formulário: seguem na mensagem pelo link da Tintim (ver ENVIAR_RESPOSTAS abaixo e a
     política de privacidade). Nunca vão para o dataLayer nem para as plataformas de anúncio.
   ========================================================================== */
(function () {
    "use strict";

    /* ---------- Os cinco links rastreáveis da Tintim (criados pelo Felipe) ----------
       No painel da Tintim, Bio, Perfil do Google e "origem não identificada" caem todos em "Outras origens" e se
       distinguem pelo NOME do link. Meta Ads e Google Ads a Tintim separa pelo clique (fbclid / gclid). */
    const LINKS = {
        instagram_bio: "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/cef09a99-427c-4c7c-ba33-6bcf69531110",
        google_perfil: "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/24c7749a-7226-4142-bdd6-b375ad8a5411",
        meta_ads: "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/f9318f64-a98a-4231-8b50-98b79ecc5830",
        google_ads: "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/c4ea4e8c-bf44-4b26-babc-f8a6055f77ac",
        direto: "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/8db6d8e7-8aa0-47a1-b0c6-40e0544e658d"
    };

    // utm_id: o sufixo de URL final recomendado pela Tintim para o Google Ads leva utm_id={creative}
    const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"];
    const IDS = {
        google_ads: ["gclid", "gbraid", "wbraid", "gad_source"],
        meta_ads: ["fbclid", "tintim_fbid"]
    };
    const MIDIA_PAGA = ["paid_social", "paid", "cpc", "ppc", "ads", "trafego-pago", "trafego_pago", "paidsocial"];
    const FONTE_META = ["facebook", "fb", "instagram", "ig", "meta", "an", "msg", "audience_network", "messenger"];
    const FONTE_GOOGLE_ADS = ["google", "google-ads", "google_ads", "googleads"];

    /* ---------- Nome, telefone e respostas na mensagem (decidido em 03/12/2026: Opção A) ----------
       A mensagem que segue pelo link da Tintim leva o texto do botão + as respostas do formulário (quem vai usar o
       aparelho, convênio, nome e WhatsApp), para o consultório já receber o necessário para dar continuidade ao
       atendimento. O link da Tintim é um endereço de terceiro e foi comprovado que o texto passa por ele (a Tintim
       insere o código de rastreio nele); por isso a política de privacidade descreve esse caminho. Para voltar a
       mandar só o texto do botão, troque para false (e ajuste a nota do formulário e a política). */
    const ENVIAR_RESPOSTAS = true;

    /* ---------- Armazenamento da sessão (nunca quebra a página se estiver bloqueado) ----------
       Navegadores em modo privado restrito ou com dados do site bloqueados podem recusar o sessionStorage. Por isso tudo
       também fica em memória: a origem continua valendo enquanto a página estiver aberta, inclusive até o envio do
       formulário (o site é uma página só). Só a navegação entre páginas depende do sessionStorage. */
    const memoria = {};
    const lerTexto = chave => {
        try { const v = sessionStorage.getItem(chave); if (v !== null) return v; } catch (erro) { }
        return Object.prototype.hasOwnProperty.call(memoria, chave) ? memoria[chave] : null;
    };
    const lerJson = chave => { try { return JSON.parse(lerTexto(chave) || "null"); } catch (erro) { return null; } };
    const gravar = (chave, valor) => {
        const texto = valor === null || valor === undefined ? null : (typeof valor === "string" ? valor : JSON.stringify(valor));
        if (texto === null) delete memoria[chave]; else memoria[chave] = texto;
        try { if (texto === null) sessionStorage.removeItem(chave); else sessionStorage.setItem(chave, texto); } catch (erro) { }
    };
    /* Consentimento de marketing: lido direto do aviso de cookies (localStorage "nm_consent"), assim funciona
       também na página de links, que não mostra o aviso mas compartilha a escolha feita no site. */
    const temConsentimentoDeMarketing = () => {
        try { const c = JSON.parse(localStorage.getItem("nm_consent") || "null"); return !!(c && c.m); } catch (erro) { return false; }
    };

    const limparUtm = valor => (valor || "").replace(/[^\p{L}\p{N} _.:|\-\/+]/gu, "").trim().slice(0, 100);
    const limparId = valor => (valor || "").replace(/[^\w\-.:|]/g, "").slice(0, 300);

    function resolverOrigem(q) {
        const fonte = (q.get("utm_source") || "").toLowerCase();
        const meio = (q.get("utm_medium") || "").toLowerCase();
        const tem = nome => !!q.get(nome);
        if (["gclid", "gbraid", "wbraid"].some(tem)) return "google_ads";
        if (tem("tintim_fbid")) return "meta_ads";
        if (["instagram", "ig"].includes(fonte) && ["bio", "organic", "organic_social", "social"].includes(meio)) return "instagram_bio";
        if (fonte === "google" && ["perfil", "organic", "gbp", "maps"].includes(meio)) return "google_perfil";
        if (FONTE_META.includes(fonte) && (MIDIA_PAGA.includes(meio) || tem("fbclid"))) return "meta_ads";
        if (FONTE_GOOGLE_ADS.includes(fonte) && MIDIA_PAGA.includes(meio)) return "google_ads";
        return "";
    }

    /* ---------- Captura na chegada (e de novo quando a pessoa responde ao aviso de cookies) ---------- */
    function capturar() {
        let q;
        try { q = new URLSearchParams(location.search); } catch (erro) { return; }
        // Sem consentimento de marketing não fica identificador de clique guardado (cobre a retirada do consentimento).
        if (!temConsentimentoDeMarketing()) gravar("nm_ids", null);

        const origem = resolverOrigem(q);
        const temUtm = UTM.some(nome => q.get(nome));
        if (!origem && !temUtm) return;   // sem sinal novo: mantém a origem da visita

        gravar("nm_origin", origem || null);
        const utm = {};
        UTM.forEach(nome => { const v = limparUtm(q.get(nome)); if (v) utm[nome] = v; });
        gravar("nm_utm", Object.keys(utm).length ? utm : null);

        const ids = {};
        if (origem && IDS[origem] && temConsentimentoDeMarketing()) {
            IDS[origem].forEach(nome => { const v = limparId(q.get(nome)); if (v) ids[nome] = v; });
        }
        gravar("nm_ids", Object.keys(ids).length ? ids : null);
    }
    capturar();
    document.addEventListener("nm:consent", capturar);

    /* ---------- O que o resto do site consulta ---------- */
    const origem = () => lerTexto("nm_origin") || "direto";
    const utm = () => lerJson("nm_utm") || {};
    /* UTMs para os eventos do GTM (dataLayer): sem o utm_term. No Google Ads ele traz a busca da pessoa ({keyword}), que
       revela o tratamento de interesse, e esse tipo de dado não vai para as ferramentas de medição (regra do projeto).
       A Tintim, que atende o consultório, continua recebendo todos pelo link. */
    const utmParaEventos = () => { const { utm_term, ...resto } = utm(); return resto; };
    const linkBase = o => LINKS[o || origem()] || LINKS.direto;
    function idsDaVisita() {
        const o = origem();
        const guardados = temConsentimentoDeMarketing() ? (lerJson("nm_ids") || {}) : {};
        const saida = {};
        (IDS[o] || []).forEach(nome => { if (guardados[nome]) saida[nome] = guardados[nome]; });
        return saida;
    }
    const consulta = (parametros, texto) => {
        const partes = Object.keys(parametros).map(nome => `${nome}=${encodeURIComponent(parametros[nome])}`);
        // O texto vai por último: a Tintim lê o "text" até o próximo "&" (por isso o encodeURIComponent troca & e # por %26 e %23).
        if (texto) partes.push(`text=${encodeURIComponent(texto)}`);
        return partes.join("&");
    };

    /* Endereço final do WhatsApp: link da Tintim da origem + parâmetros da visita + mensagem. */
    function urlWhatsapp(texto) {
        const base = linkBase();
        const q = consulta({ ...utm(), ...idsDaVisita() }, texto);
        return q ? `${base}?${q}` : base;
    }

    /* Parâmetros para repassar ao site de Ortodontia (cartão da página de links). Sem sinal de origem, nada é repassado:
       quem chega direto na página de links não é marcado como "bio". */
    function consultaParaOSite() {
        const o = origem();
        const parametros = { ...utm(), ...idsDaVisita() };
        if ((o === "instagram_bio" || o === "google_perfil") && !parametros.utm_campaign) parametros.utm_campaign = "links_bio";
        return consulta(parametros);
    }

    window.nmRastreio = {
        origem, utm, utmParaEventos, linkBase, urlWhatsapp, consultaParaOSite,
        enviarRespostas: ENVIAR_RESPOSTAS
    };
})();
