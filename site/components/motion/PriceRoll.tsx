"use client";

import { useEffect, useRef } from "react";
import { EASE_OUT, motionOn } from "@/lib/motion";

/**
 * Valor do preço. O texto real fica no DOM desde o servidor (busca e leitor de tela
 * leem o preço certo). Quando entra na tela, uma camada aria-hidden sobe os dígitos
 * no lugar exato de cada algarismo, como contador nixie; ao fim a camada some e o
 * texto real volta a ser o que se vê. Sem largura nova: cada célula copia a caixa
 * do caractere real, e os algarismos são tabulares.
 */

const rolled = new Set<string>();
let observer: IntersectionObserver | null = null;
const pending = new WeakMap<Element, () => void>();

function watch(el: Element, run: () => void) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        observer?.unobserve(e.target);
        pending.get(e.target)?.();
        pending.delete(e.target);
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );
  pending.set(el, run);
  observer.observe(el);
  return () => {
    observer?.unobserve(el);
    pending.delete(el);
  };
}

function roll(value: HTMLElement): Promise<void> {
  const root = value.parentElement;
  const text = value.firstChild;
  if (!root || !(text instanceof Text)) return Promise.resolve();
  const chars = text.data;
  const box = root.getBoundingClientRect();
  const layer = document.createElement("span");
  layer.setAttribute("aria-hidden", "true");
  layer.className = "price-roll";

  const digitsTotal = chars.replace(/\D/g, "").length;
  const anims: Animation[] = [];
  let d = 0;
  const range = document.createRange();
  for (let i = 0; i < chars.length; i++) {
    range.setStart(text, i);
    range.setEnd(text, i + 1);
    const r = range.getBoundingClientRect();
    const cell = document.createElement("span");
    cell.className = "price-roll-cell";
    cell.style.cssText = `left:${r.left - box.left}px;top:${r.top - box.top}px;width:${r.width}px;height:${r.height}px;line-height:${r.height}px`;
    const ch = chars[i];
    if (/\d/.test(ch)) {
      // Odômetro: os algarismos da direita giram mais. Começa vazio e sobe até o real.
      const steps = 3 + Math.round((d / Math.max(1, digitsTotal - 1)) * 4);
      const target = Number(ch);
      const col = document.createElement("span");
      col.className = "price-roll-col";
      const seq = [""];
      for (let k = steps - 1; k >= 0; k--) seq.push(String((target - k + 10 * steps) % 10));
      for (const s of seq) {
        const n = document.createElement("span");
        n.style.height = `${r.height}px`;
        n.textContent = s;
        col.append(n);
      }
      cell.append(col);
      anims.push(
        col.animate([{ transform: "translateY(0)" }, { transform: `translateY(${-steps * r.height}px)` }], {
          duration: 520 + steps * 40,
          delay: d * 35,
          easing: EASE_OUT,
          fill: "both",
        }),
      );
      d++;
    } else {
      cell.textContent = ch;
    }
    layer.append(cell);
  }
  range.detach();
  // Esconde o texto real no mesmo instante em que a camada entra, e devolve ao fim.
  value.setAttribute("data-rolling", "");
  root.append(layer);
  return Promise.all(anims.map((a) => a.finished))
    .catch(() => undefined)
    .then(() => {
      layer.remove();
      value.removeAttribute("data-rolling");
    });
}

export function PriceValue({ text, rollKey }: { text: string; rollKey?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !rollKey) return;
    const done = () => el.setAttribute("data-rolled", "");
    if (rolled.has(rollKey) || !motionOn()) return done();
    return watch(el, () => {
      rolled.add(rollKey);
      document.fonts.ready.then(() => roll(el)).finally(done);
    });
  }, [rollKey]);

  return (
    <span ref={ref} data-price-value data-roll={rollKey ? "" : undefined}>
      {text}
    </span>
  );
}
