/* Page text, EN first then PT. Elements with data-t="key" get T[lang][key].
 * The EN/PT buttons in the CeL header set <html lang>; this file follows it and fires "langchange".
 * ?lang=pt in the URL opens the page in Portuguese. */
(function (g) {
  "use strict";
  const T = {
    en: {
      eyebrow: "Ciência e Letras · Lab tool",
      h1: "How chatbots evolved",
      lead: "A map of how chatbots and the models behind them evolved since ChatGPT (2022): which company makes each chatbot, its closed and open models, and what each chatbot runs today, with official sources. Updated when the tools change.",
      hojeH: "What each chatbot runs today",
      hojeLead: "What the companies say in official pages and what a free account shows on screen. Where neither says it, the table says so.",
      thChat: "Chatbot", thFree: "Free plan", thPaid: "Paid plans", thPick: "Can you choose the model?", thSrc: "Official sources",
      checked: "Checked on", formerly: "formerly", stamp: "Checked on {d}. Models change often: confirm in the app itself.",
      mapH: "The timeline since 2022",
      ptOnly: "The map and the quarter-by-quarter list are in Portuguese. Timeline by Hélder Palheira.",
      foot: "© Ciência e Letras — Formação Especializada, Lda. See the panel on the right for licence and citation.",
    },
    pt: {
      eyebrow: "Ciência e Letras · Ferramenta do laboratório",
      h1: "A evolução dos chatbots",
      lead: "Um mapa da evolução dos chatbots e dos modelos por trás deles desde o ChatGPT (2022): que empresa faz cada chatbot, os seus modelos fechados e abertos, e o que cada chatbot usa hoje, com fontes oficiais. Atualizado quando as ferramentas mudam.",
      hojeH: "O que cada chatbot usa hoje",
      hojeLead: "O que as empresas dizem em páginas oficiais e o que se vê no ecrã de uma conta gratuita. Quando nenhum o diz, a tabela diz isso mesmo.",
      thChat: "Chatbot", thFree: "Plano gratuito", thPaid: "Planos pagos", thPick: "Dá para escolher o modelo?", thSrc: "Fontes oficiais",
      checked: "Verificado a", formerly: "antes", stamp: "Verificado a {d}. Os modelos mudam muitas vezes: confirme na própria aplicação.",
      mapH: "A cronologia desde 2022",
      ptOnly: "Cronologia de Hélder Palheira.",
      foot: "© Ciência e Letras — Formação Especializada, Lda. Licença e citação no painel à direita.",
    },
  };
  const q = new URLSearchParams(location.search).get("lang");
  try { if (q === "pt" || q === "en") localStorage.setItem("celLang", q); } catch (e) {}
  const lang = () => ((document.documentElement.lang || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
  const t = k => (T[lang()][k] ?? T.en[k] ?? k);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function apply() {
    document.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
    document.dispatchEvent(new Event("langchange"));
  }
  new MutationObserver(apply).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  document.addEventListener("DOMContentLoaded", apply);
  g.PAGE = { T, t, esc, lang };
})(window);
