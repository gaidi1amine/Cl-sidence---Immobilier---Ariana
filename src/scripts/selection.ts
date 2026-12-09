// "Ma sélection": refs kept on the visitor's phone, no account, no server.
const KEY = "clesidence-selection";

export const getSel = (): string[] => {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
};
const setSel = (refs: string[]) => {
  localStorage.setItem(KEY, JSON.stringify(refs));
  document.dispatchEvent(new CustomEvent("selection:change", { detail: refs }));
};
export const toggleSel = (ref: string) => {
  const s = getSel();
  setSel(s.includes(ref) ? s.filter((r) => r !== ref) : [...s, ref]);
};
export const clearSel = () => setSel([]);

export function renderSel() {
  const s = getSel();
  document.querySelectorAll<HTMLElement>("[data-sel-count]").forEach((el) => {
    el.textContent = String(s.length);
    el.closest<HTMLElement>("[data-sel-link]")?.classList.toggle("has", s.length > 0);
  });
  document.querySelectorAll<HTMLButtonElement>("[data-fav]").forEach((b) => {
    const on = s.includes(b.dataset.fav ?? "");
    b.setAttribute("aria-pressed", String(on));
    const label = b.querySelector<HTMLElement>("[data-fav-label]");
    if (label) label.textContent = on ? "Dans ma sélection" : "Ajouter à ma sélection";
  });
}

export function initSel() {
  renderSel();
  document.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-fav]");
    if (!b) return;
    e.preventDefault();
    toggleSel(b.dataset.fav ?? "");
  });
  document.addEventListener("selection:change", renderSel);
  window.addEventListener("storage", renderSel);
}
