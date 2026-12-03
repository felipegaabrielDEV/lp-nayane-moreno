/* ==========================================================================
   Formulário antes do WhatsApp
   Todo botão com data-wa abre esta janela. Depois de validar, a pessoa segue
   para o WhatsApp do consultório com a mensagem do botão + as respostas, e
   confirma o envio por lá. Sem JavaScript, os botões continuam indo direto ao
   WhatsApp (href montado em script.js).

   Eventos (eventos.js → GTM), com os nomes do guia do gestor de tráfego:
     form_open      abriu o formulário
     form_start     mexeu no primeiro campo
     form_error     tentou enviar com erro
     generate_lead  envio válido            → Meta: Lead · GA4: evento principal
     click_whatsapp seguiu para o WhatsApp  → Meta: Contact
   Nome, telefone (nem embaralhado), perfil do paciente e convênio nunca vão
   para o dataLayer.

   Origem da visita e link da Tintim: ver rastreio.js. No envio, a pessoa segue para o link rastreável da Tintim
   da origem dela (Meta Ads, Google Ads, bio do Instagram, perfil do Google ou sem origem), com a mensagem do botão.
   ========================================================================== */
(function () {
    "use strict";
    const modal = document.getElementById("lead-modal");
    const form = document.getElementById("lead-form");
    if (!modal || !form) return;

    const janela = modal.querySelector(".lead-janela");
    const passo = document.getElementById("lead-passo");
    const sucesso = document.getElementById("lead-sucesso");
    const campos = {
        paciente: document.getElementById("lead-paciente"),
        convenio: document.getElementById("lead-convenio"),
        operadora: document.getElementById("lead-operadora"),   // "Qual convênio?", só com "Sim"
        nome: form.elements.nome,
        whatsapp: form.elements.whatsapp
    };
    const valorDe = nome => form.elements[nome]?.value || ""; // nos grupos de opção, devolve a opção marcada
    const textoDaEscolha = nome => form.querySelector(`input[name="${nome}"]:checked`)?.nextElementSibling?.textContent.trim() || "";
    const track = (evento, params) => { if (typeof window.nayaneTrack === "function") window.nayaneTrack(evento, params); };

    /* ---------- Origem da visita ----------
       Reconhecida e guardada por rastreio.js (carregado antes deste arquivo). Se ele faltar, o envio segue
       direto pelo wa.me, como antes: o formulário nunca depende da Tintim para funcionar. */
    const R = window.nmRastreio;
    const origemDaVisita = () => R ? R.origem() : "direto";
    const utmDaVisita = () => R ? R.utmParaEventos() : {};   // sem utm_term: ver rastreio.js

    /* ---------- Posição do botão no rastreamento ----------
       Os botões dos aparelhos levam a mesma posição ("aparelhos"): o tipo de aparelho é tratamento de interesse e
       não vai para as plataformas de anúncio (regra de privacidade do projeto). A mensagem do WhatsApp continua
       citando o aparelho, porque ela é conversa direta com o consultório. */
    const posicaoRastreio = origem => origem.startsWith("aparelho_") ? "aparelhos" : origem;

    /* ---------- Telefone: máscara e validação (DDD + fixo ou celular) ---------- */
    const digitos = valor => valor.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    function formatarTelefone(valor) {
        const d = digitos(valor);
        if (d.length <= 2) return d.length ? `(${d}` : "";
        if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
        if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
        return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    }
    function telefoneValido(valor) {
        const d = digitos(valor);
        if (d.length !== 10 && d.length !== 11) return false;
        if (+d.slice(0, 2) < 11 || d[2] === "0") return false;
        return d.length === 10 || d[2] === "9";
    }

    campos.whatsapp.addEventListener("input", () => {
        campos.whatsapp.value = formatarTelefone(campos.whatsapp.value);
    });

    /* ---------- Validação ---------- */
    const usaConvenio = () => valorDe("convenio") === "sim";
    // Nome sem caracteres de controle nem invisíveis (ninguém forja o código de rastreio da Tintim nem quebra a linha da
    // mensagem). A validação usa o nome já limpo: um nome só de caracteres invisíveis não passa.
    const limparNome = valor => valor.replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202F\u2060\uFEFF]/g, " ").trim().replace(/\s+/g, " ").slice(0, 80);   // 80 letras: cabe qualquer nome real e mantém o código da Tintim fora do nome
    const regras = {
        paciente: () => Boolean(valorDe("paciente")),
        convenio: () => Boolean(valorDe("convenio")),
        // "Qual convênio?" só vale quando aparece na tela (com "Sim")
        operadora: () => !usaConvenio() || Boolean(valorDe("operadora")),
        nome: () => limparNome(campos.nome.value).length >= 2,
        whatsapp: () => telefoneValido(campos.whatsapp.value)
    };
    const erroDe = nome => document.getElementById(`lead-${nome}-erro`);

    function marcarErro(nome, mostrar) {
        const campo = campos[nome];
        const erro = erroDe(nome);
        campo.classList.toggle("invalido", mostrar);
        // A mensagem só fica ligada ao campo enquanto há erro (senão o leitor de tela a anunciaria sempre)
        if (mostrar) campo.setAttribute("aria-describedby", erro.id);
        else campo.removeAttribute("aria-describedby");
        if (campo.tagName === "INPUT") campo.setAttribute("aria-invalid", String(mostrar));
        erro.hidden = !mostrar;
    }

    Object.keys(campos).forEach(nome => {
        const alvo = campos[nome];
        const reconferir = () => { if (alvo.classList.contains("invalido")) marcarErro(nome, !regras[nome]()); };
        alvo.addEventListener("input", reconferir);
        alvo.addEventListener("change", reconferir);
        if (alvo.tagName === "INPUT") alvo.addEventListener("blur", () => { if (alvo.value) marcarErro(nome, !regras[nome]()); });
    });

    /* "Qual convênio?" aparece quando a pessoa marca "Sim". Ao esconder, a escolha e o erro são limpos,
       para nada antigo ir para a mensagem. A lista são os convênios atendidos (Amil, SulAmérica, Porto Seguro e Petrobras);
       para mudar as opções, mexa no #lead-operadora do index.html. */
    function atualizarConvenio() {
        const mostrar = usaConvenio();
        if (!mostrar) {
            form.querySelectorAll('input[name="operadora"]').forEach(r => { r.checked = false; });
            marcarErro("operadora", false);
        }
        campos.operadora.hidden = !mostrar;
    }
    form.addEventListener("change", evento => { if (evento.target.name === "convenio") atualizarConvenio(); });

    // Início do formulário: primeira alteração em qualquer campo, uma vez por abertura
    let origemBotao = "sem_posicao";
    let comecou = false;
    form.addEventListener("input", () => { if (!comecou) { comecou = true; track("form_start", { form_id: "whatsapp_lead", cta_position: posicaoRastreio(origemBotao) }); } });
    form.addEventListener("change", () => { if (!comecou) { comecou = true; track("form_start", { form_id: "whatsapp_lead", cta_position: posicaoRastreio(origemBotao) }); } });

    /* ---------- Abrir e fechar ---------- */
    let quemAbriu = null;
    const focaveis = () => [...janela.querySelectorAll("button, input, a[href]")].filter(el => !el.disabled && el.offsetParent !== null);

    function mostrarPasso(feito) {
        passo.hidden = feito;
        sucesso.hidden = !feito;
        janela.setAttribute("aria-labelledby", feito ? "lead-sucesso-titulo" : "lead-titulo");
        if (feito) janela.removeAttribute("aria-describedby");
        else janela.setAttribute("aria-describedby", "lead-intro");
    }

    function abrir(botao) {
        quemAbriu = botao;
        origemBotao = botao.dataset.waOrigin || "sem_posicao";
        comecou = false;
        atualizarConvenio();
        mostrarPasso(false);
        modal.hidden = false;
        document.body.classList.add("lead-aberto");
        requestAnimationFrame(() => modal.classList.add("aberto"));
        track("form_open", { form_id: "whatsapp_lead", cta_position: posicaoRastreio(origemBotao) });
        setTimeout(() => form.querySelector('input[name="paciente"]').focus({ preventScroll: true }), 60);
    }

    function fechar() {
        modal.classList.remove("aberto");
        document.body.classList.remove("lead-aberto");
        modal.hidden = true;
        if (quemAbriu && document.contains(quemAbriu)) quemAbriu.focus({ preventScroll: true });
    }

    document.addEventListener("click", evento => {
        const botao = evento.target.closest("[data-wa]");
        if (!botao || modal.contains(botao)) return;
        evento.preventDefault();
        abrir(botao);
    });
    modal.querySelectorAll("[data-lead-fechar]").forEach(el => el.addEventListener("click", fechar));

    document.addEventListener("keydown", evento => {
        if (modal.hidden) return;
        if (evento.key === "Escape") fechar();
        if (evento.key === "Tab") {
            const itens = focaveis();
            const primeiro = itens[0];
            const ultimo = itens[itens.length - 1];
            if (evento.shiftKey && document.activeElement === primeiro) { evento.preventDefault(); ultimo.focus(); }
            else if (!evento.shiftKey && document.activeElement === ultimo) { evento.preventDefault(); primeiro.focus(); }
        }
    });

    /* Link de reserva da confirmação: o endereço leva o nome e o telefone no texto da mensagem, por isso NÃO vai
       para o href (medidores de "clique de saída" o enviariam ao Google). Ele fica só na memória e abre no clique. */
    let urlDaConversa = "";
    document.getElementById("lead-sucesso-link").addEventListener("click", evento => {
        evento.preventDefault();
        if (!urlDaConversa) return;
        const aba = window.open(urlDaConversa, "_blank");
        if (aba) aba.opener = null;
        else window.location.href = urlDaConversa;
    });

    /* ---------- Envio: valida, registra e segue para o WhatsApp ---------- */
    form.addEventListener("submit", evento => {
        evento.preventDefault();
        const invalidos = Object.keys(regras).filter(nome => !regras[nome]());
        Object.keys(regras).forEach(nome => marcarErro(nome, invalidos.includes(nome)));
        if (invalidos.length) {
            const primeiro = campos[invalidos[0]];
            (primeiro.tagName === "FIELDSET" ? primeiro.querySelector("input") : primeiro).focus();
            track("form_error", { form_id: "whatsapp_lead", error_fields: invalidos.join(",") });
            return;
        }

        const respostas = {
            nome: limparNome(campos.nome.value),
            whatsapp: formatarTelefone(campos.whatsapp.value),
            paciente: valorDe("paciente"),
            convenio: valorDe("convenio")
        };
        // Qual convênio: vai SÓ na mensagem do WhatsApp (pelo link da Tintim, ver rastreio.js), nunca para o dataLayer
        // nem para as plataformas de anúncio.
        const textoConvenio = usaConvenio() ? `Sim, ${valorDe("operadora")}` : textoDaEscolha("convenio");
        const wa = window.nmWhats || {};
        const textoDoBotao = wa.mensagem ? wa.mensagem(origemBotao) : "Olá! Vim pelo site e quero agendar uma avaliação de ortodontia com a Dra. Nayane Moreno.";
        /* Ordem das linhas: a Tintim insere um código invisível de rastreio NO MEIO do texto (na posição ceil(tamanho / 2),
           medido em 03/12/2026, sem olhar o que há ali). Com nome e WhatsApp por último, o meio cai no texto do botão ou
           nas perguntas de múltipla escolha, e o nome e o telefone chegam sem caractere invisível no meio (que atrapalharia
           copiar o número ou buscar o nome). O teste ferramentas/testar-tintim.js confere isso para todos os botões. */
        const mensagemCompleta = [
            textoDoBotao,
            "",
            `*Quem vai usar o aparelho:* ${textoDaEscolha("paciente")}`,
            `*Convênio:* ${textoConvenio}`,
            `*Nome:* ${respostas.nome}`,
            `*WhatsApp:* ${respostas.whatsapp}`
        ].join("\n");
        const origem = origemDaVisita();

        /* Destino: o link rastreável da Tintim da origem da visita (é ele que faz a conversa aparecer na origem certa
           no painel da Tintim), com a mensagem completa (R.enviarRespostas, em rastreio.js). Sem rastreio.js, volta ao
           wa.me com a mensagem completa, o comportamento de antes. */
        let base, url;
        if (R) {
            base = R.linkBase(origem);
            url = R.urlWhatsapp(R.enviarRespostas ? mensagemCompleta : textoDoBotao);
        } else {
            const numero = wa.numero || (document.querySelector('meta[name="whatsapp-number"]')?.content || "").replace(/\D/g, "");
            base = numero ? `https://wa.me/${numero}` : "https://wa.me/";
            url = `${base}?text=${encodeURIComponent(mensagemCompleta)}`;
        }

        // Rastreamento: só o formulário, o botão e a origem da visita. Nada do que a pessoa respondeu
        // (nome, telefone, perfil do paciente, convênio) vai para o dataLayer.
        track("generate_lead", {
            form_id: "whatsapp_lead",
            cta_position: posicaoRastreio(origemBotao),
            visit_origin: origem,
            ...utmDaVisita()
        });
        track("click_whatsapp", { cta_position: posicaoRastreio(origemBotao), link_url: base });

        const aba = window.open(url, "_blank");
        if (aba) aba.opener = null;
        else window.location.href = url; // o navegador bloqueou a nova aba: abre na mesma
        form.reset();
        atualizarConvenio();   // esconde de novo as perguntas do convênio
        Object.keys(campos).forEach(nome => marcarErro(nome, false));

        // Confirmação no lugar do formulário, com o link caso o WhatsApp não tenha aberto
        document.getElementById("lead-sucesso-nome").textContent = `, ${respostas.nome.split(" ")[0]}`;
        urlDaConversa = url;
        mostrarPasso(true);
        janela.scrollTop = 0;
        document.getElementById("lead-sucesso-titulo").focus({ preventScroll: true });
    });
})();
