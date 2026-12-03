"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEEDBACKS, MARCAS, type Servico } from "@/lib/servicos";
import { linkWhatsApp } from "@/lib/contato";
import { Carrossel } from "./ServicoModal";
import "./servico-versoes.css";

const curva = [0.22, 1, 0.36, 1] as const;
const sobe = {
  initial: { y: 30, opacity: 0 },
  whileInView: { y: 0, opacity: 1 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: curva },
};

function Cta({ s, claro = false }: { s: Servico; claro?: boolean }) {
  return (
    <a className={`v2btn ${claro ? "svb__cta-claro" : ""}`} href={linkWhatsApp(`Olá! Quero saber mais sobre ${s.t}.`)} target="_blank" rel="noreferrer noopener">
      Quero esse serviço <ArrowRight size={17} />
    </a>
  );
}

function Projetos({ s }: { s: Servico }) {
  return (
    <>
      {s.projetos?.map((slug) => MARCAS.find((m) => m.slug === slug)!).map((p) => (
        <motion.section className="svx__projeto" key={p.slug} {...sobe}>
          <div className="svx__projeto-cabeca">
            <div>
              <p className="sv__rot">Trabalho feito · {p.segmento}</p>
              <h3>{p.nome}</h3>
            </div>
            <a className="sv__mundo" href={`#marca/${p.slug}`} style={{ background: p.tema.fundo, color: p.tema.tinta }}>
              <span className="sv__mundo-cores" aria-hidden>
                {p.cores.slice(0, 3).map((c) => <i key={c.hex} style={{ background: c.hex }} />)}
              </span>
              Ver o universo <ArrowUpRight size={16} />
            </a>
          </div>
          <Carrossel imgs={p.pecas.map((x) => x.img)} alt={`${p.nome}: ${s.t}`} />
        </motion.section>
      ))}
    </>
  );
}

/* ---------- B: editorial, capa cheia e coluna fixa ---------- */
export function VersaoB({ s }: { s: Servico }) {
  // Capa com foto (texto por cima): no mosaico de logos, usa a primeira foto da galeria.
  const capa = s.capaMosaico ? s.galeria[1] ?? s.galeria[0] : s.capa;
  return (
    <div className="svb">
      <header className="svc__topo">
        <motion.p className="sv__rot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          {s.n} · Serviço
        </motion.p>
        <motion.h1 className="svb__titulo" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8, ease: curva }}>
          {s.t}
        </motion.h1>
        <motion.p className="svc__lede" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.7 }}>
          {s.lede}
        </motion.p>
        <Cta s={s} />
      </header>
      <div className="svb__faixa">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <motion.img src={capa} alt="" initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3, duration: 1.3, ease: curva }} />
      </div>

      <div className="svb__grade">
        <aside className="svb__lado">
          <div className="svb__fixo">
            {s.numeros.map(([n, l]) => (
              <div className="svb__num" key={l}><strong>{n}</strong><span>{l}</span></div>
            ))}
            <Cta s={s} />
          </div>
        </aside>

        <div className="svb__conteudo">
          <motion.section {...sobe}>
            <p className="sv__rot">O que está incluído</p>
            <ol className="svb__inclui">
              {s.inclui.map(([k, v], j) => (
                <li key={k}><span>{String(j + 1).padStart(2, "0")}</span><div><h3>{k}</h3><p>{v}</p></div></li>
              ))}
            </ol>
          </motion.section>

          <Projetos s={s} />

          <motion.section {...sobe}>
            <p className="sv__rot">Como funciona</p>
            <ol className="svb__linha">
              {s.etapas.map(([k, v]) => (
                <li key={k}><i aria-hidden /><h3>{k}</h3><p>{v}</p></li>
              ))}
            </ol>
          </motion.section>

          <motion.blockquote className="svb__para" {...sobe}>
            <span>Para quem é</span>
            {s.paraQuem}
          </motion.blockquote>

          <motion.section {...sobe}>
            <p className="sv__rot">O que os clientes dizem</p>
            <div className="svb__falas">
              {s.feedbacks.map((id) => {
                const f = FEEDBACKS[id];
                return (
                  <figure key={id}>
                    <blockquote>“{f.q}”</blockquote>
                    <figcaption>Recebido pelo WhatsApp · {f.c}</figcaption>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.print} alt={`Print da conversa: ${f.q}`} loading="lazy" />
                  </figure>
                );
              })}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}

/* ---------- C: bento, tudo em blocos ---------- */
export function VersaoC({ s }: { s: Servico }) {
  const fotos = [...(s.capaMosaico ?? [s.capa]), ...s.galeria];
  const f = FEEDBACKS[s.feedbacks[0]];
  return (
    <div className="svc">
      <header className="svc__topo">
        <motion.p className="sv__rot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
          {s.n} · Serviço
        </motion.p>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.8, ease: curva }}>
          {s.t}
        </motion.h1>
        <motion.p className="svc__lede" initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35, duration: 0.7 }}>
          {s.lede}
        </motion.p>
        <Cta s={s} />
      </header>

      <div className="svc__bento">
        <motion.figure className="svc__b svc__b--foto" {...sobe}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fotos[0]} alt="" />
        </motion.figure>

        {s.numeros.map(([n, l], j) => (
          <motion.div className={`svc__b svc__b--num ${j === 0 ? "svc__b--ouro" : ""}`} key={l} {...sobe} transition={{ ...sobe.transition, delay: j * 0.06 }}>
            <strong>{n}</strong><span>{l}</span>
          </motion.div>
        ))}

        <motion.div className="svc__b svc__b--para" {...sobe}>
          <span className="sv__rot">Para quem é</span>
          <p>{s.paraQuem}</p>
        </motion.div>

        <motion.div className="svc__b svc__b--inclui" {...sobe}>
          <span className="sv__rot">O que está incluído</span>
          <ul>
            {s.inclui.map(([k, v]) => <li key={k}><strong>{k}</strong><span>{v}</span></li>)}
          </ul>
        </motion.div>

        <motion.figure className="svc__b svc__b--foto2" {...sobe}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fotos[1] ?? fotos[0]} alt="" loading="lazy" />
        </motion.figure>

        <motion.div className="svc__b svc__b--etapas" {...sobe}>
          <span className="sv__rot">Como funciona</span>
          <ol>
            {s.etapas.map(([k, v], j) => <li key={k}><em>{j + 1}</em><strong>{k}</strong><span>{v}</span></li>)}
          </ol>
        </motion.div>

        <motion.figure className="svc__b svc__b--fala" {...sobe}>
          <blockquote>“{f.q}”</blockquote>
          <figcaption>Recebido pelo WhatsApp · {f.c}</figcaption>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.print} alt="Print da conversa" loading="lazy" />
        </motion.figure>
      </div>

      <Projetos s={s} />

      {s.feedbacks.length > 1 && (
        <div className="svc__mais">
          {s.feedbacks.slice(1).map((id) => (
            <motion.figure key={id} {...sobe}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FEEDBACKS[id].print} alt={`Print da conversa: ${FEEDBACKS[id].q}`} loading="lazy" />
            </motion.figure>
          ))}
        </div>
      )}
    </div>
  );
}
