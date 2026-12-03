"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MARCAS } from "@/lib/servicos";
import { linkWhatsApp } from "@/lib/contato";
import "./marca.css";

const curva = [0.22, 1, 0.36, 1] as const;

// O "universo" de uma identidade: a página inteira veste as cores da marca.
export function MarcaPagina({ slug, onClose, onIr }: { slug: string | null; onClose: () => void; onIr: (slug: string) => void }) {
  const m = MARCAS.find((x) => x.slug === slug);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!m) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    caixa.current?.scrollTo(0, 0);
    return () => removeEventListener("keydown", k);
  }, [m, onClose]);

  const i = MARCAS.findIndex((x) => x.slug === slug);
  const prox = MARCAS[(i + 1) % MARCAS.length];

  return (
    <AnimatePresence>
      {m && (
        <motion.div
          key="marca"
          ref={caixa}
          className="mc"
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={m.nome}
          style={{
            ["--mc-fundo" as string]: m.tema.fundo,
            ["--mc-fundo2" as string]: m.tema.fundo2,
            ["--mc-tinta" as string]: m.tema.tinta,
            ["--mc-tinta2" as string]: m.tema.tinta2,
            ["--mc-destaque" as string]: m.tema.destaque,
          }}
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: curva }}
        >
          <div className="mc__barra">
            <button onClick={onClose}><ArrowLeft size={16} /> Identidade visual</button>
            <span>Íntegra · {m.segmento}</span>
          </div>

          <motion.div key={m.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <header className="mc__hero">
              <motion.p className="mc__rot" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.6, ease: curva }}>
                Identidade visual · {m.segmento}
              </motion.p>
              <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45, duration: 0.8, ease: curva }}>
                {m.nome}
              </motion.h1>
              <motion.p className="mc__hist" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.7, ease: curva }}>
                {m.historia}
              </motion.p>
              <motion.ul className="mc__entregas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                {m.entregas.map((e) => <li key={e}>{e}</li>)}
              </motion.ul>
            </header>

            <div className="mc__pecas">
              {m.pecas.map((p, j) => <Peca key={p.img} img={p.img} legenda={p.legenda} n={j + 1} raiz={caixa} />)}
            </div>

            <section className="mc__paleta">
              <p className="mc__rot">Paleta</p>
              <div className="mc__cores">
                {m.cores.map((c, j) => (
                  <motion.div
                    key={c.hex}
                    className="mc__cor"
                    initial={{ y: 40, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ root: caixa, once: true, amount: 0.4 }}
                    transition={{ delay: j * 0.08, duration: 0.7, ease: curva }}
                  >
                    <span style={{ background: c.hex }} />
                    <strong>{c.nome}</strong>
                    <small>{c.hex}</small>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="mc__cta">
              <h2>Sua marca também pode ter um universo assim.</h2>
              <a href={linkWhatsApp(`Olá! Vi a identidade da ${m.nome} no site e quero uma para a minha marca.`)} target="_blank" rel="noreferrer noopener">
                Quero uma identidade <ArrowRight size={17} />
              </a>
            </section>

            <button className="mc__prox" onClick={() => onIr(prox.slug)}>
              <span><small>Próxima identidade</small>{prox.nome}</span>
              <ArrowUpRight size={22} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Peca({ img, legenda, n, raiz }: { img: string; legenda: string; n: number; raiz: React.RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, container: raiz, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  return (
    <motion.figure
      ref={ref}
      className="mc__peca"
      initial={{ y: 60, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ root: raiz, once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: curva }}
    >
      <div className="mc__peca-img">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img src={img} alt={legenda} loading="lazy" style={{ y }} />
      </div>
      <figcaption><span>{String(n).padStart(2, "0")}</span>{legenda}</figcaption>
    </motion.figure>
  );
}
