// Testes do rastreio da Tintim (rastreio.js + lead-form.js + links/index.html).
// Como rodar (na raiz do repositório):
//   python3 -m http.server 8123 --bind 127.0.0.1 &      # serve o site localmente
//   node ferramentas/testar-tintim.js
// Tudo que não é local (GTM, fontes, Tintim) é bloqueado: o teste confere a URL que o site ABRIRIA no WhatsApp,
// sem acessar a Tintim. Usa só dados fictícios. Requer o pacote "playwright".
// Testes da integração Tintim (local). Uso: node teste_tintim.js  (servidor estático na porta 8123, raiz = repositório)
const { chromium } = require("playwright");
const BASE = "http://127.0.0.1:8123";
const T = "https://tintim.link/whatsapp/4016a63f-25e1-45a6-8101-f5a9374de309/";
// Os cinco links, copiados do documento do Felipe (conferidos à parte, aqui são o "gabarito")
const LINK = {
    instagram_bio: T + "cef09a99-427c-4c7c-ba33-6bcf69531110",
    google_perfil: T + "24c7749a-7226-4142-bdd6-b375ad8a5411",
    meta_ads: T + "f9318f64-a98a-4231-8b50-98b79ecc5830",
    google_ads: T + "c4ea4e8c-bf44-4b26-babc-f8a6055f77ac",
    direto: T + "8db6d8e7-8aa0-47a1-b0c6-40e0544e658d"
};
let ok = 0, falhas = [];
const checa = (nome, cond, detalhe) => { if (cond) { ok++; console.log("  ok   " + nome); } else { falhas.push(nome); console.log("  FALHA " + nome + (detalhe ? "  → " + detalhe : "")); } };

async function novaPagina(browser, { consent, tamanho = { width: 390, height: 844 } } = {}) {
    const ctx = await browser.newContext({ viewport: tamanho });
    const page = await ctx.newPage();
    const erros = [], externos = [];
    page.on("pageerror", e => erros.push("pageerror: " + e.message));
    page.on("console", m => { if (m.type() === "error" && !/Failed to load resource|ERR_/.test(m.text())) erros.push("console: " + m.text()); });
    // Bloqueia tudo que não é local (GTM, fontes, Elfsight, Tintim) e registra o que tentou sair
    await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => { externos.push(route.request().url()); route.abort(); });
    await page.addInitScript(({ consent }) => {
        window.__abertas = [];
        window.open = (url, alvo) => { window.__abertas.push(url); return { opener: null }; };
        if (consent) { try { localStorage.setItem("nm_consent", JSON.stringify({ v: 1, a: !!consent.a, m: !!consent.m, e: !!consent.e, ts: "2026-12-03T00:00:00Z" })); } catch (e) { } }
    }, { consent });
    return { ctx, page, erros, externos };
}

async function enviaFormulario(page, { nome = "Maria Teste", tel = "79 99999-1234", paciente = "adulto", convenio = "sim", operadora = "Amil" } = {}) {
    await page.evaluate(() => (window.__abertas = []));
    await page.click('[data-wa][data-wa-origin="hero"]');
    await page.waitForSelector("#lead-modal:not([hidden])");
    await page.check(`input[name=paciente][value=${paciente}]`, { force: true });
    await page.check(`input[name=convenio][value=${convenio}]`, { force: true });
    if (convenio === "sim") await page.check(`input[name=operadora][value="${operadora}"]`, { force: true });
    await page.fill("#lead-nome", nome);
    await page.fill("#lead-whatsapp", tel);
    await page.click(".lead-enviar[type=submit]");
    await page.waitForSelector("#lead-sucesso:not([hidden])", { timeout: 3000 }).catch(() => { });
    return page.evaluate(() => window.__abertas.slice());
}

const decodifica = url => { const u = new URL(url); const p = {}; u.searchParams.forEach((v, k) => (p[k] = v)); return { base: u.origin + u.pathname, p, bruto: url }; };

(async () => {
    const browser = await chromium.launch();

    // ============ 1. Os cinco canais no site (com consentimento de marketing) ============
    console.log("\n[1] Cinco canais no site de Ortodontia — consentimento de marketing CONCEDIDO");
    const cenarios = [
        { nome: "Meta Ads (tintim_fbid + UTMs do Meta)", q: "?utm_source=ig&utm_medium=Instagram_Reels&utm_campaign=orto-aparelho&utm_content=anuncio1&tintim_fbid=987654321&fbclid=FB123", esperado: "meta_ads", ids: ["fbclid", "tintim_fbid"], semIds: ["gclid"] },
        { nome: "Meta Ads (só UTMs pagas + fbclid, sem tintim_fbid)", q: "?utm_source=facebook&utm_medium=paid_social&utm_campaign=c1&fbclid=FB999", esperado: "meta_ads", ids: ["fbclid"], semIds: [] },
        { nome: "Google Ads (gclid + UTMs da Tintim)", q: "?gclid=GCL123&gad_source=1&utm_source=google-ads&utm_medium=trafego-pago&utm_campaign=orto&utm_content=ad7&utm_term=aparelho%20aracaju", esperado: "google_ads", ids: ["gclid", "gad_source"], semIds: ["fbclid"] },
        { nome: "Google Ads (só gclid, sem UTM)", q: "?gclid=SOGCL", esperado: "google_ads", ids: ["gclid"], semIds: [] },
        { nome: "Bio do Instagram (+ fbclid que o Instagram põe)", q: "?utm_source=instagram&utm_medium=bio&utm_campaign=links_bio&fbclid=IGWRAP", esperado: "instagram_bio", ids: [], semIds: ["fbclid", "gclid"] },
        { nome: "Perfil do Google", q: "?utm_source=google&utm_medium=perfil&utm_campaign=links_bio", esperado: "google_perfil", ids: [], semIds: ["gclid", "fbclid"] },
        { nome: "Direto (sem parâmetro)", q: "", esperado: "direto", ids: [], semIds: ["gclid", "fbclid"] },
        { nome: "fbclid isolado NÃO é anúncio", q: "?fbclid=SOFB", esperado: "direto", ids: [], semIds: ["fbclid"] },
        { nome: "UTM desconhecida (newsletter) cai em direto", q: "?utm_source=newsletter&utm_medium=email", esperado: "direto", ids: [], semIds: [] }
    ];
    for (const c of cenarios) {
        console.log(" · " + c.nome);
        const { ctx, page, erros } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/index.html" + c.q, { waitUntil: "load" });
        const abertas = await enviaFormulario(page);
        checa("abriu exatamente 1 WhatsApp", abertas.length === 1, JSON.stringify(abertas));
        const d = decodifica(abertas[0] || "https://x/");
        checa("link da Tintim correto (" + c.esperado + ")", d.base === LINK[c.esperado], d.base);
        c.ids.forEach(id => checa("leva " + id, !!d.p[id], JSON.stringify(d.p)));
        c.semIds.forEach(id => checa("NÃO leva " + id, !d.p[id], JSON.stringify(d.p)));
        checa("texto vai por último na URL", /[?&]text=[^&]*$/.test(abertas[0] || ""), abertas[0]);
        checa("sem erro de JavaScript", erros.length === 0, erros.join(" | "));
        await ctx.close();
    }

    // ============ 2. Consentimento negado / não respondido ============
    console.log("\n[2] Sem consentimento de marketing: link certo, SEM identificador de clique");
    for (const consent of [null, { a: false, m: false, e: false }]) {
        const { ctx, page } = await novaPagina(browser, { consent });
        await page.goto(BASE + "/index.html?gclid=GCL1&gad_source=1&utm_source=google-ads&utm_medium=trafego-pago&utm_campaign=orto", { waitUntil: "load" });
        const abertas = await enviaFormulario(page);
        const d = decodifica(abertas[0] || "https://x/");
        const rotulo = consent ? "consentimento NEGADO" : "aviso ainda sem resposta";
        checa(rotulo + ": link do Google Ads", d.base === LINK.google_ads, d.base);
        checa(rotulo + ": sem gclid", !d.p.gclid && !d.p.gad_source, JSON.stringify(d.p));
        checa(rotulo + ": UTMs seguem", d.p.utm_campaign === "orto", JSON.stringify(d.p));
        const ids = await page.evaluate(() => sessionStorage.getItem("nm_ids"));
        checa(rotulo + ": nada de nm_ids guardado", ids === null, ids);
        await ctx.close();
    }
    console.log(" · Aceita o aviso DEPOIS de chegar: os identificadores passam a seguir");
    {
        const { ctx, page } = await novaPagina(browser, { consent: null });
        await page.goto(BASE + "/index.html?gclid=TARDE&utm_source=google-ads&utm_medium=trafego-pago", { waitUntil: "load" });
        await page.waitForSelector("#aviso-cookies:not([hidden])");
        await page.click('[data-consent="aceitar"]');
        const abertas = await enviaFormulario(page);
        const d = decodifica(abertas[0] || "https://x/");
        checa("gclid segue após aceitar", d.p.gclid === "TARDE", JSON.stringify(d.p));
        await ctx.close();
    }
       console.log(" · Retira o consentimento: o identificador some");
    {
        const { ctx, page } = await novaPagina(browser, { consent: null });   // sem pré-consentimento: controlo o localStorage à mão
        await page.goto(BASE + "/index.html", { waitUntil: "load" });
        await page.evaluate(() => localStorage.setItem("nm_consent", JSON.stringify({ v: 1, a: true, m: true, e: false })));
        await page.goto(BASE + "/index.html?gclid=RETIRA&utm_source=google-ads&utm_medium=trafego-pago", { waitUntil: "load" });
        const antes = await page.evaluate(() => sessionStorage.getItem("nm_ids"));
        checa("com consentimento, nm_ids guardado", !!antes, antes);
        await page.evaluate(() => localStorage.setItem("nm_consent", JSON.stringify({ v: 1, a: false, m: false, e: false })));
        await page.goto(BASE + "/index.html", { waitUntil: "load" });   // volta sem sinal novo, já sem consentimento
        const depois = await page.evaluate(() => sessionStorage.getItem("nm_ids"));
        checa("sem consentimento, nm_ids apagado", depois === null, depois);
        await ctx.close();
    }

    // ============ 3. Origem preservada na navegação e visita nova substitui a anterior ============
    console.log("\n[3] Navegação e visitas");
    {
        const { ctx, page } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/index.html?utm_source=instagram&utm_medium=bio&utm_campaign=links_bio", { waitUntil: "load" });
        await page.evaluate(() => document.querySelector("#convenios")?.scrollIntoView());
        await page.goto(BASE + "/index.html#duvidas", { waitUntil: "load" });  // navega sem parâmetros novos
        let abertas = await enviaFormulario(page);
        checa("origem da bio preservada depois de navegar", decodifica(abertas[0]).base === LINK.instagram_bio, abertas[0]);
        await page.goto(BASE + "/index.html?gclid=NOVA&utm_source=google-ads&utm_medium=trafego-pago", { waitUntil: "load" });
        abertas = await enviaFormulario(page);
        const d = decodifica(abertas[0]);
        checa("visita nova (Google Ads) substitui a bio", d.base === LINK.google_ads && d.p.gclid === "NOVA", abertas[0]);
        checa("não sobra utm da visita anterior", d.p.utm_medium === "trafego-pago", JSON.stringify(d.p));
        await ctx.close();
    }

    // ============ 4. Privacidade: nada de nome/telefone/respostas no link nem no dataLayer ============
    console.log("\n[4] Privacidade e formulário");
    {
        const { ctx, page, erros } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/index.html?utm_source=instagram&utm_medium=bio", { waitUntil: "load" });
        const abertas = await enviaFormulario(page, { nome: "Maria Teste", tel: "79 99999-1234", convenio: "sim", operadora: "SulAmérica" });
        const txt = decodeURIComponent(abertas[0]);
        checa("padrão: mensagem SEM nome", !/Maria/.test(txt), txt);
        checa("padrão: mensagem SEM telefone", !/99999|9999-1234/.test(txt), txt);
        checa("padrão: mensagem SEM convênio/operadora", !/Sul|Amil|Conv/i.test(txt.split("text=")[1] || ""), txt);
        checa("padrão: mensagem leva o texto do botão", /Vim pelo site e quero agendar/.test(txt), txt);
        const dl = JSON.stringify(await page.evaluate(() => window.dataLayer));
        checa("dataLayer sem nome", !/Maria/.test(dl));
        checa("dataLayer sem telefone", !/99999|9999-1234/.test(dl));
        checa("dataLayer sem convênio", !/Sul|Amil/i.test(dl));
        const lead = await page.evaluate(() => window.dataLayer.find(e => e && e.event === "generate_lead"));
        checa("generate_lead com visit_origin = instagram_bio", lead && lead.visit_origin === "instagram_bio", JSON.stringify(lead));
        const clique = await page.evaluate(() => window.dataLayer.find(e => e && e.event === "click_whatsapp"));
        checa("click_whatsapp mantém o evento", !!clique && !!clique.event_id, JSON.stringify(clique));
        checa("eventos têm event_id", lead && !!lead.event_id);
        checa("sem erro de JavaScript", erros.length === 0, erros.join(" | "));
        // confirma que o link de reserva da confirmação só abre no clique
        const hrefReserva = await page.getAttribute("#lead-sucesso-link", "href");
        checa("link de reserva não guarda a URL no href", hrefReserva === "#", hrefReserva);
        await page.evaluate(() => (window.__abertas = []));
        await page.click("#lead-sucesso-link");
        const reserva = await page.evaluate(() => window.__abertas.slice());
        checa("link de reserva abre o link da Tintim da origem", reserva.length === 1 && decodifica(reserva[0]).base === LINK.instagram_bio, JSON.stringify(reserva));
        await ctx.close();
    }
    console.log(" · Modo com respostas (ENVIAR_RESPOSTAS = true): a mensagem personalizada de antes");
    {
        const { ctx, page } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/index.html?utm_source=google&utm_medium=perfil", { waitUntil: "load" });
        await page.evaluate(() => { window.nmRastreio.enviarRespostas = true; });
        const abertas = await enviaFormulario(page, { nome: "Maria Teste", tel: "79 99999-1234", paciente: "adolescente", convenio: "sim", operadora: "Amil" });
        const d = decodifica(abertas[0]);
        checa("link do perfil do Google", d.base === LINK.google_perfil, d.base);
        checa("texto tem nome, WhatsApp, quem usa e convênio", /\*Nome:\* Maria Teste/.test(d.p.text) && /\*WhatsApp:\* \(79\) 99999-1234/.test(d.p.text) && /adolescente/i.test(d.p.text) && /Sim, Amil/.test(d.p.text), d.p.text);
        checa("texto multilinha chega inteiro e codificado (sem & nem # soltos)", /^[^&#]*$/.test(abertas[0].split("text=")[1]), abertas[0]);
        await ctx.close();
    }
    console.log(" · Validação do formulário continua barrando campos vazios");
    {
        const { ctx, page } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/index.html", { waitUntil: "load" });
        await page.click('[data-wa][data-wa-origin="hero"]');
        await page.waitForSelector("#lead-modal:not([hidden])");
        await page.click(".lead-enviar[type=submit]");
        const abertas = await page.evaluate(() => window.__abertas.slice());
        checa("envio vazio não abre WhatsApp", abertas.length === 0);
        const erroVisivel = await page.isVisible("#lead-paciente-erro");
        checa("mostra mensagem de erro", erroVisivel);
        const fe = await page.evaluate(() => window.dataLayer.find(e => e && e.event === "form_error"));
        checa("evento form_error registrado", !!fe, JSON.stringify(fe));
        await ctx.close();
    }
    console.log(" · Sem rastreio.js o formulário continua enviando (wa.me, mensagem completa)");
    {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await ctx.newPage();
        await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
        await page.route("**/rastreio.js*", r => r.abort());
        await page.addInitScript(() => { window.__abertas = []; window.open = u => { window.__abertas.push(u); return { opener: null }; }; });
        await page.goto(BASE + "/index.html", { waitUntil: "load" });
        const abertas = await enviaFormulario(page);
        checa("abriu wa.me com a mensagem completa", /^https:\/\/wa\.me\/5579999452813\?text=/.test(abertas[0] || "") && /Nome/.test(decodeURIComponent(abertas[0] || "")), abertas[0]);
        await ctx.close();
    }
    console.log(" · O pixel da Tintim NÃO é carregado, nenhum cookie tt_* é gravado");
    {
        const { ctx, page, externos } = await novaPagina(browser, { consent: { a: true, m: true, e: true } });
        await page.goto(BASE + "/index.html?gclid=X&utm_source=google-ads&utm_medium=trafego-pago", { waitUntil: "load" });
        await enviaFormulario(page);
        const cookies = await page.evaluate(() => document.cookie);
        checa("sem cookie tt_*", !/tt_/.test(cookies), cookies);
        checa("nenhuma requisição ao tintim.app durante o uso", !externos.some(u => /tintim\.app/.test(u)), externos.join(","));
        checa("nenhuma requisição ao tintim.link (o link só abre no WhatsApp)", !externos.some(u => /tintim\.link/.test(u)), externos.join(","));
        await ctx.close();
    }

    // ============ 5. Página de links da bio ============
    console.log("\n[5] Página de links da bio");
    const textoDe = u => decodeURIComponent(new URL(u).searchParams.get("text") || "");
    const casosLinks = [
        { nome: "Bio do Instagram", q: "?utm_source=instagram&utm_medium=bio", origem: "instagram_bio", canal: "pelo Instagram", site: "utm_source=instagram&utm_medium=bio&utm_campaign=links_bio" },
        { nome: "Perfil do Google", q: "?utm_source=google&utm_medium=perfil", origem: "google_perfil", canal: "pelo Google", site: "utm_source=google&utm_medium=perfil&utm_campaign=links_bio" },
        { nome: "Direto (sem origem)", q: "", origem: "direto", canal: "pelo site", site: "" }
    ];
    for (const c of casosLinks) {
        console.log(" · " + c.nome);
        const { ctx, page, erros } = await novaPagina(browser, { consent: null });
        await page.goto(BASE + "/links/index.html" + c.q, { waitUntil: "load" });
        const hrefs = await page.$$eval(".grade a.bn", as => as.map(a => a.getAttribute("href")));
        checa("5 cartões na ordem", hrefs.length === 5);
        checa("cartão 1 (Clínico): link da Tintim da origem", hrefs[0].startsWith(LINK[c.origem] + "?"), hrefs[0]);
        checa("cartão 1: mensagem diz '" + c.canal + "'", textoDe(hrefs[0]).includes("Vim " + c.canal), textoDe(hrefs[0]));
        checa("cartão 3 (Miofuncional): link da Tintim da origem", hrefs[2].startsWith(LINK[c.origem] + "?"), hrefs[2]);
        checa("cartão 3: mensagem diz '" + c.canal + "'", textoDe(hrefs[2]).includes("Vim " + c.canal), textoDe(hrefs[2]));
        const esperadoSite = c.site ? "../?" + c.site : "../";
        checa("cartão 2 (Ortodontia) repassa a origem: " + esperadoSite, hrefs[1] === esperadoSite, hrefs[1]);
        checa("cartão 4 (Mentoria) inalterado", hrefs[3] === "https://dranayanemoreno.com.br/", hrefs[3]);
        checa("cartão 5 (Localização) inalterado", /^https:\/\/www\.google\.com\/maps\/place\//.test(hrefs[4]), hrefs[4]);
        checa("sem identificadores de clique nos cartões", !/fbclid|gclid/.test(hrefs[0] + hrefs[2]));
        const cookies = await page.evaluate(() => document.cookie);
        checa("página de links não grava cookie", cookies === "", cookies);
        const sh = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        checa("sem rolagem horizontal (390px)", sh);
        checa("sem erro de JavaScript", erros.length === 0, erros.join(" | "));
        await ctx.close();
    }
    console.log(" · Sem JavaScript: cartões 1 e 3 usam o link 'origem não identificada' e o 2 vai ao site sem origem");
    {
        const ctx = await browser.newContext({ javaScriptEnabled: false });
        const page = await ctx.newPage();
        await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
        await page.goto(BASE + "/links/index.html?utm_source=instagram&utm_medium=bio", { waitUntil: "load" });
        const hrefs = await page.$$eval(".grade a.bn", as => as.map(a => a.getAttribute("href")));
        checa("cartão 1 sem JS → link 5", hrefs[0].startsWith(LINK.direto + "?text="), hrefs[0]);
        checa("cartão 3 sem JS → link 5", hrefs[2].startsWith(LINK.direto + "?text="), hrefs[2]);
        checa("cartão 2 sem JS → ../", hrefs[1] === "../", hrefs[1]);
        await ctx.close();
    }
    console.log(" · Da bio até o formulário do site (mesma aba): a origem 'bio' chega ao link da Tintim");
    {
        const { ctx, page, erros } = await novaPagina(browser, { consent: { a: true, m: true, e: false } });
        await page.goto(BASE + "/links/index.html?utm_source=instagram&utm_medium=bio", { waitUntil: "load" });
        await page.click(".grade a.b2");
        await page.waitForURL(/\/index\.html|\/\?utm|127\.0\.0\.1:8123\/(\?|$)/, { timeout: 5000 }).catch(() => { });
        await page.waitForSelector('[data-wa][data-wa-origin="hero"]', { timeout: 5000 });
        const url = page.url();
        checa("chegou ao site com a UTM da bio", /utm_source=instagram/.test(url) && /utm_medium=bio/.test(url) && /utm_campaign=links_bio/.test(url), url);
        const abertas = await enviaFormulario(page);
        checa("envio do site usa o link da Bio do Instagram", decodifica(abertas[0]).base === LINK.instagram_bio, abertas[0]);
        checa("sem erro de JavaScript", erros.length === 0, erros.join(" | "));
        await ctx.close();
    }
    console.log(" · Da bio, com origem Google (perfil), cliques nos cartões 1 e 3 abrem a nova aba com a URL certa");
    {
        const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
        const page = await ctx.newPage();
        await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
        await page.goto(BASE + "/links/index.html?utm_source=google&utm_medium=perfil", { waitUntil: "load" });
        const alvo = await page.$eval(".grade a.b1", a => [a.target, a.rel]);
        checa("cartão 1 abre em nova aba com rel seguro", alvo[0] === "_blank" && /noopener/.test(alvo[1]), alvo.join(","));
        await ctx.close();
    }

    await browser.close();
    console.log(`\nRESULTADO: ${ok} verificações ok, ${falhas.length} falhas`);
    if (falhas.length) { console.log("FALHAS:\n - " + falhas.join("\n - ")); process.exit(1); }
})().catch(e => { console.error("ERRO NO TESTE:", e); process.exit(2); });
