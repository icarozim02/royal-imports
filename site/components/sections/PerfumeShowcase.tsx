"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/icons";
import { visibleProducts } from "@/lib/catalog/select";
import type { Line, Product, Settings } from "@/lib/catalog/types";
import { installmentsFor, whatsappHref } from "@/lib/whatsapp";
import { ProductCard } from "./ProductCard";
import { ProductSheet } from "./ProductSheet";
import { ProductHighlights } from "./ProductHighlights";
import { displayName } from "@/lib/catalog/select";

const TABS: { line: Line; name: string; size: string }[] = [
  { line: "arabe_100", name: "Árabes", size: "100 ml" },
  { line: "arabic_25", name: "Arabic Collection", size: "25 ml" },
  { line: "brand_25", name: "Brand Collection", size: "25 ml" },
];
const PAGE = 8;
type Gender = "feminino" | "masculino" | null;

const pill =
  "inline-flex min-h-11 items-center px-4 text-[0.9375rem] border transition-colors aria-pressed:bg-ink aria-pressed:text-paper aria-pressed:border-ink";

export function PerfumeShowcase({ products, settings, initialProductId, highlightExclude = [] }: {
  products: Product[];
  settings: Settings;
  /** Veio de /p/<id>: o endereço vira /#produto-<id> e a gaveta abre como num link antigo. */
  initialProductId?: string;
  /** Hero e destaque "nota por nota" já aparecem na página; o trilho mostra outros. */
  highlightExclude?: string[];
}) {
  const [line, setLine] = useState<Line>("arabe_100");
  const [gender, setGender] = useState<Gender>(null);
  const [promo, setPromo] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [query, setQuery] = useState("");
  const [order, setOrder] = useState("catalog");
  const [selected, setSelected] = useState<Product | null>(null);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const counts = useMemo(
    () => Object.fromEntries(TABS.map((t) => [t.line, visibleProducts(products, { line: t.line }).length])),
    [products],
  );

  const list = useMemo(() => {
    const ps = visibleProducts(products, { line: query.trim() ? undefined : line, gender: gender ?? undefined });
    const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
    const term = normalize(query.trim());
    const found = ps.filter(p => (!promo || p.old_price_cents != null) && (!term || normalize([displayName(p), p.line === "brand_25" ? null : p.brand, p.family, ...p.accords].filter(Boolean).join(" ")).includes(term)));
    if (order !== "catalog") found.sort((a, b) => {
      if (a.price_cents == null) return b.price_cents == null ? 0 : 1;
      if (b.price_cents == null) return -1;
      return order === "price-up" ? a.price_cents - b.price_cents : b.price_cents - a.price_cents;
    });
    return found;
  }, [products, line, gender, promo, query, order]);

  const chooseLine = useCallback((l: Line) => {
    setLine(l);
    setLimit(PAGE);
    setQuery("");
  }, []);

  // Links "#perfumes-<linha>" (bloco de coleções) abrem a aba certa.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#perfumes-(arabe_100|arabic_25|brand_25)$/);
      if (!m) return;
      chooseLine(m[1] as Line);
      setGender(null);
      setPromo(false);
      setQuery("");
      sectionRef.current?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [chooseLine]);

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? TABS.length - 1 : (i + delta + TABS.length) % TABS.length;
    chooseLine(TABS[next].line);
    tabRefs.current[next]?.focus();
  };

  const open = useCallback((p: Product, el: HTMLElement) => {
    setTrigger(el);
    setSelected(p);
    window.history.pushState({ royalProduct: true }, "", `#produto-${encodeURIComponent(p.id)}`);
  }, []);
  const close = useCallback(() => {
    setSelected(null);
    if (window.location.hash.startsWith("#produto-")) {
      if (window.history.state?.royalProduct) window.history.back();
      else window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    const fromProductHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#produto-")) { setSelected(null); return; }
      const id = hash.slice(9);
      const p = products.find(p => encodeURIComponent(p.id) === id && p.status !== "oculto");
      setSelected(p ?? null);
    };
    if (initialProductId != null && window.location.pathname.startsWith("/p/")) {
      const known = products.some(p => p.id === initialProductId && p.status !== "oculto");
      window.history.replaceState(null, "", known ? `/#produto-${encodeURIComponent(initialProductId)}` : "/");
    }
    fromProductHash();
    window.addEventListener("hashchange", fromProductHash);
    return () => window.removeEventListener("hashchange", fromProductHash);
  }, [products, initialProductId]);

  const shown = list.slice(0, limit);
  const rest = list.length - shown.length;
  const activeTab = TABS.find((t) => t.line === line)!;

  return (
    <section id="perfumes" ref={sectionRef} aria-labelledby="perfumes-title" className="border-t border-line">
      <div className="mx-auto w-full max-w-[100rem] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <ProductHighlights products={products.filter(p => p.line === "arabe_100" && p.status === "ativo" && p.image_path && !highlightExclude.includes(p.id)).slice(0, 4)} onOpen={open} />
        <Reveal className="grid gap-4 lg:grid-cols-12 lg:items-end">
          <h2
            id="perfumes-title"
            className="font-wide text-[clamp(2.25rem,7vw,4rem)] leading-none font-light tracking-[-0.035em] lg:col-span-6"
          >
            Perfumes
          </h2>
          <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted lg:col-span-6 lg:justify-self-end">
            Toque no perfume para ver as notas. Gostou? Toque em “Quero este” e o pedido já vai escrito no WhatsApp.
          </p>
        </Reveal>

        <div role="tablist" aria-label="Linhas de perfume" className="mt-10 grid grid-cols-3 border-b border-line lg:mt-14 lg:flex lg:gap-10">
          {TABS.map((t, i) => {
            const active = t.line === line;
            return (
              <button
                key={t.line}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`tab-${t.line}`}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls="vitrine-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => chooseLine(t.line)}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`-mb-px flex min-h-14 flex-col items-start justify-end gap-0.5 border-b-2 pr-2 pb-3 text-left transition-colors ${
                  active ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                <span className="text-[0.9375rem] leading-tight font-medium lg:text-lg">{t.name}</span>
                <span className="font-typed text-xs">
                  {t.size} · {counts[t.line]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="catalog-search">
          <label className="catalog-query"><span>Encontrar perfume</span><input id="buscar-perfumes" type="search" value={query} maxLength={120} placeholder="Nome, marca, código ou família" onChange={e => { setQuery(e.target.value); setLimit(PAGE); }} /></label>
          <label className="catalog-order"><span>Ordenar por</span><select value={order} onChange={e => setOrder(e.target.value)}><option value="catalog">Ordem do catálogo</option><option value="price-up">Menor preço</option><option value="price-down">Maior preço</option></select></label>
        </div>
        {query.trim() ? <p className="mt-3 text-sm text-muted">Busca em todas as linhas. Escolha uma coleção para voltar a navegar por linha.</p> : null}
        <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar">
          {(
            [
              [null, "Todos"],
              ["feminino", "Feminino"],
              ["masculino", "Masculino"],
            ] as const
          ).map(([g, label]) => (
            <button
              key={label}
              type="button"
              aria-pressed={gender === g}
              onClick={() => {
                setGender(g);
                setLimit(PAGE);
              }}
              className={`${pill} border-line bg-strip hover:border-ink`}
            >
              {label}
            </button>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
          <button
            type="button"
            aria-pressed={promo}
            onClick={() => {
              setPromo((v) => !v);
              setLimit(PAGE);
            }}
            className={`${pill} border-gold bg-strip hover:bg-paper-deep`}
          >
            Promoções
          </button>
          <p className="ml-auto w-full font-typed text-sm text-muted sm:w-auto" aria-live="polite">
            {list.length} {list.length === 1 ? "perfume" : "perfumes"}
          </p>
        </div>

        <div id="vitrine-panel" role="tabpanel" aria-labelledby={query.trim() ? undefined : `tab-${activeTab.line}`} aria-label={query.trim() ? "Resultados em todas as linhas" : undefined} className="mt-8">
          {shown.length ? (
            <ul className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14">
              {shown.map((p) => (
                <li key={p.id} className="flex">
                  <ProductCard
                    p={p}
                    installments={installmentsFor(p, settings)}
                    href={whatsappHref(p, settings)}
                    onOpen={open}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="border border-dashed border-line px-6 py-12 text-center">
              <p className="font-wide text-xl font-light">Nada com esse filtro agora.</p>
              <p className="mt-2 text-muted">Tira um filtro ou pergunta pro Deyvid no WhatsApp.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setGender(null);
                    setPromo(false);
                    setQuery("");
                  }}
                  className="inline-flex min-h-11 items-center justify-center border border-ink px-5 font-medium"
                >
                  Limpar filtros
                </button>
                <a
                  href={whatsappHref(null, settings)}
                  data-wa-section="busca-vazia"
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-ink px-5 font-medium text-paper"
                >
                  <WhatsAppIcon size={17} />
                  Perguntar no WhatsApp
                </a>
              </div>
            </div>
          )}

          {rest > 0 ? (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((n) => n + PAGE)}
                className="inline-flex min-h-12 items-center gap-3 border border-ink px-7 font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                Ver mais
                <span className="font-typed text-sm">+{Math.min(PAGE, rest)} de {rest}</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <ProductSheet
        product={selected}
        installments={selected ? installmentsFor(selected, settings) : 0}
        href={selected ? whatsappHref(selected, settings) : ""}
        onClose={close}
        returnFocus={trigger}
      />
    </section>
  );
}
