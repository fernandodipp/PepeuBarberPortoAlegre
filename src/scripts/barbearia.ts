// Movimentos próprios da Pepeu Barber (por cima do movimento.ts da receita):
// - ferramentas agem uma vez ao entrar na tela (tesoura corta, navalha abre...)
// - estrelas acendem, placar conta até 195, barra enche
// - cadeira do CTA final reclina
// - poste de barbearia gira devagar e ganha um empurrão com a rolagem
// Movimento reduzido (portão de acessibilidade): nada se desloca; estrelas e placar já aparecem prontos.
const reduzir = () =>
  document.documentElement.dataset.reducao === "on" && matchMedia("(prefers-reduced-motion: reduce)").matches;

let limpar: Array<() => void> = [];

function aoEntrar(sel: string, fn: (el: HTMLElement) => void, margem = "0px 0px -12% 0px") {
  const els = document.querySelectorAll<HTMLElement>(sel);
  if (!els.length) return;
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      fn(e.target as HTMLElement);
    });
  }, { rootMargin: margem });
  els.forEach((el) => io.observe(el));
  limpar.push(() => io.disconnect());
}

function contar(el: HTMLElement, r: boolean) {
  const alvo = Number(el.dataset.conta);
  if (!alvo || r) return;
  const t0 = performance.now();
  const dur = 1600;
  const passo = (t: number) => {
    const p = Math.min((t - t0) / dur, 1);
    const suave = 1 - Math.pow(1 - p, 4);
    el.textContent = String(Math.round(alvo * suave));
    if (p < 1) requestAnimationFrame(passo);
  };
  el.textContent = "0";
  requestAnimationFrame(passo);
}

function poste(r: boolean) {
  const faixas = document.querySelectorAll<HTMLElement>(".poste-faixas");
  if (!faixas.length || r) return;
  let visivel = false;
  let fase = 0;
  let ultimoY = window.scrollY;
  let ultimoT = performance.now();
  let id = 0;
  const io = new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel && !id) { ultimoT = performance.now(); id = requestAnimationFrame(quadro); }
  });
  faixas.forEach((f) => io.observe(f));
  function quadro(t: number) {
    const dt = Math.min(t - ultimoT, 50);
    ultimoT = t;
    const dy = window.scrollY - ultimoY;
    ultimoY = window.scrollY;
    // Só gira com a rolagem (WCAG 2.2.2: nada de giro contínuo sozinho). dt fica para referência.
    void dt;
    fase = (fase + Math.max(Math.min(dy, 40), -40) * 0.35) % 112;
    if (fase < 0) fase += 112;
    faixas.forEach((f) => f.style.setProperty("--fase", fase.toFixed(2)));
    id = visivel ? requestAnimationFrame(quadro) : 0;
  }
  limpar.push(() => { io.disconnect(); cancelAnimationFrame(id); id = 0; });
}

function montar() {
  const r = reduzir();
  try {
    if (!r) {
      aoEntrar("[data-ferramenta]", (el) => {
        // um pequeno atraso para a ferramenta agir depois que o cartão assentou
        setTimeout(() => {
          el.classList.add("agir");
          setTimeout(() => el.classList.remove("agir"), 1700);
        }, 450);
      });
      // Parede da casa: skates e quadro balançam no prego ao entrar na tela
      aoEntrar("[data-pendura]", (el) => {
        el.classList.remove("balanca");
        void el.offsetWidth;
        el.classList.add("balanca");
      }, "0px 0px -15% 0px");
    }
    aoEntrar("[data-estrelas]", (el) => el.classList.add("acesa"), "0px");
    aoEntrar(".placar", (el) => {
      el.classList.add("acesa");
      el.querySelectorAll<HTMLElement>("[data-conta]").forEach((c) => contar(c, r));
    });
    aoEntrar("[data-cadeira]", (el) => el.classList.add("acesa"), "0px 0px -25% 0px");
    poste(r);
  } catch (erro) {
    console.warn("[barbearia] desligado:", erro);
    document.querySelectorAll("[data-estrelas], .placar").forEach((el) => el.classList.add("acesa"));
  }
}

document.addEventListener("astro:page-load", montar);
document.addEventListener("astro:before-swap", () => {
  limpar.forEach((f) => { try { f(); } catch { /* segue */ } });
  limpar = [];
});
