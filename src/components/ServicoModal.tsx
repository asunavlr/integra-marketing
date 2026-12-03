"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { FEEDBACKS, SERVICOS } from "@/lib/servicos";
import { linkWhatsApp } from "@/lib/contato";
import "./servico.css";

// Página de detalhe de um serviço, aberta por cima do site (#servico/<slug>).
export function ServicoModal({ slug, onClose, onIr }: { slug: string | null; onClose: () => void; onIr: (slug: string) => void }) {
  const s = SERVICOS.find((x) => x.slug === slug);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!s) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    caixa.current?.scrollTo(0, 0);
    return () => removeEventListener("keydown", k);
  }, [s, onClose]);

  const i = SERVICOS.findIndex((x) => x.slug === slug);
  const prox = SERVICOS[(i + 1) % SERVICOS.length];

  return (
    <AnimatePresence>
      {s && (
        <motion.div
          key="servico"
          ref={caixa}
          className="sv"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={s.t}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sv__barra">
            <p>Serviços / <span>{s.t}</span></p>
            <button onClick={onClose} aria-label="Fechar"><X size={16} /></button>
          </div>

          <motion.article
            key={s.slug}
            className="sv__corpo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="sv__topo">
              <header>
                <p className="sv__rot">{s.n} · Serviço</p>
                <h1>{s.t}</h1>
                <p className="sv__lede">{s.lede}</p>
                <a className="v2btn" href={linkWhatsApp(`Olá! Quero saber mais sobre ${s.t}.`)} target="_blank" rel="noreferrer noopener">
                  Quero esse serviço <ArrowRight size={17} />
                </a>
              </header>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.capa} alt="" className="sv__capa" />
            </div>

            <div className="sv__numeros">
              {s.numeros.map(([n, l]) => (
                <div key={l}><strong>{n}</strong><span>{l}</span></div>
              ))}
            </div>

            <div className="sv__bloco">
              <p className="sv__lado">O que está incluído</p>
              <dl className="sv__lista">
                {s.inclui.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>

            {s.projetos?.map((p) => (
              <section className="sv__projeto" key={p.nome}>
                <div className="sv__projeto-cabeca">
                  <p className="sv__rot">Trabalho feito</p>
                  <h2>{p.nome}</h2>
                  <p>{p.desc}</p>
                </div>
                <div className="sv__projeto-grade">
                  {p.imgs.map((src) => (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img key={src} src={src} alt={`${p.nome}: ${s.t}`} loading="lazy" />
                  ))}
                </div>
              </section>
            ))}

            <div className="sv__galeria">
              {s.galeria.map((g) => (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img key={g} src={g} alt="" loading="lazy" />
              ))}
            </div>

            <div className="sv__bloco">
              <p className="sv__lado">Como funciona</p>
              <ol className="sv__etapas">
                {s.etapas.map(([k, v], j) => (
                  <li key={k}><span>{String(j + 1).padStart(2, "0")}</span><h3>{k}</h3><p>{v}</p></li>
                ))}
              </ol>
            </div>

            <div className="sv__bloco">
              <p className="sv__lado">Para quem é</p>
              <p className="sv__frase">{s.paraQuem}</p>
            </div>

<div className="sv__bloco">
              <p className="sv__lado">O que os clientes dizem</p>
              <div className="sv__feeds">
                {s.feedbacks.map((id) => {
                  const f = FEEDBACKS[id];
                  return (
                    <figure className="sv__feed" key={id}>
                      <blockquote>“{f.q}”</blockquote>
                      <figcaption>Recebido pelo WhatsApp · {f.c}</figcaption>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={f.print} alt={`Print da conversa: ${f.q}`} loading="lazy" />
                    </figure>
                  );
                })}
              </div>
            </div>

            <button className="sv__prox" onClick={() => onIr(prox.slug)}>
              <span><small>Próximo serviço</small>{prox.t}</span>
              <ArrowUpRight size={22} />
            </button>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
