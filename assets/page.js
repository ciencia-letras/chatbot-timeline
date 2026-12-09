/* Renders the «today» table from data/timeline.js (hoje). Follows the page language and re-renders on "langchange". */
(function () {
  "use strict";
  const D = window.CEL_CHATBOT_TIMELINE;
  const { t, esc, lang } = window.PAGE;
  const dt = s => s.split("-").reverse().join("/");
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } };
  function render() {
    const L = lang();
    const el = document.getElementById("hoje");
    if (!el || !D) return;
    el.innerHTML = `<thead><tr><th scope="col">${esc(t("thChat"))}</th><th scope="col">${esc(t("thFree"))}</th><th scope="col">${esc(t("thPaid"))}</th><th scope="col">${esc(t("thPick"))}</th><th scope="col">${esc(t("thSrc"))}</th></tr></thead>
      <tbody>${D.hoje.map(h => `<tr>
        <th scope="row"><b>${esc(h.chatbot)}</b><span>${esc(h.empresa)}${h.formerly ? ` · ${esc(t("formerly"))} ${esc(h.formerly)}` : ""}</span></th>
        <td data-l="${esc(t("thFree"))}">${esc(h.gratuito[L] || h.gratuito.pt)}</td>
        <td data-l="${esc(t("thPaid"))}">${esc(h.pago[L] || h.pago.pt)}</td>
        <td data-l="${esc(t("thPick"))}">${esc(h.escolher[L] || h.escolher.pt)}</td>
        <td data-l="${esc(t("thSrc"))}" class="src">${h.fontes.map(f => `<details><summary>${esc(host(f.url))}</summary><blockquote>«${esc(f.quote)}»</blockquote><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.url.replace(/^https:\/\//, ""))}</a></details>`).join("")}</td>
      </tr>`).join("")}</tbody>`;
    document.getElementById("hoje-stamp").textContent = t("stamp").replace("{d}", dt(D.updated));
  }
  document.addEventListener("langchange", render);
  if (document.readyState !== "loading") render(); else document.addEventListener("DOMContentLoaded", render);
})();
