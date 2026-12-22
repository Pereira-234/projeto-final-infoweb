"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  GALERIA_FOTOS,
  MENSAGEM_FINAL_SURPRESA,
  PROFESSORES_HOMENAGEADOS,
} from "@/data/turma";
import { launchConfetti } from "@/lib/confetti";
import { ArrowLeftIcon, HeartIcon, SparkleIcon } from "./Icons";
import styles from "./HomenagemClient.module.css";

export default function HomenagemClient() {
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!revealed || !canvasRef.current) return undefined;
    return launchConfetti(canvasRef.current, 5000);
  }, [revealed]);

  function handleReplayConfetti() {
    if (canvasRef.current) {
      launchConfetti(canvasRef.current, 4200);
    }
  }

  const featuredPhotos = GALERIA_FOTOS.filter((foto) =>
    ["turma-professora", "turma-sala-professor", "patio-infoweb", "hero-pedra"].includes(
      foto.id
    )
  );

  if (!revealed) {
    return (
      <section className={styles.cover}>
        <div className={styles.coverBox}>
          <span className={styles.coverBadge}>
            <SparkleIcon size={15} />
            Espaço Especial • Infoweb 2023.1
          </span>
          <h1 className={styles.coverTitle}>
            Espera... tem algo que não contamos sobre este projeto
          </h1>
          <p className={styles.coverText}>
            Vocês acharam mesmo que a apresentação de hoje era só mais um site
            acadêmico de conclusão dos 4 anos? Clique abaixo quando todos os
            professores estiverem olhando para a tela.
          </p>
          <div className={styles.coverActions}>
            <button
              type="button"
              className="btn-gold"
              onClick={() => setRevealed(true)}
            >
              <SparkleIcon size={16} />
              Revelar a Surpresa
            </button>
            <Link href="/" className="btn-outline-light">
              <ArrowLeftIcon size={16} />
              Voltar ao Memorial
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <p className={styles.heroTag}>
            <HeartIcon size={16} />
            {MENSAGEM_FINAL_SURPRESA.etiqueta}
          </p>
          <h1 className={styles.heroTitle}>{MENSAGEM_FINAL_SURPRESA.titulo}</h1>
          <p className={styles.heroSubtitle}>
            {MENSAGEM_FINAL_SURPRESA.subtitulo}
          </p>
          <div className={styles.coverActions}>
            <button
              type="button"
              className="btn-gold"
              onClick={handleReplayConfetti}
            >
              <SparkleIcon size={16} />
              Mais confete!
            </button>
            <Link href="/" className="btn-outline-light">
              <ArrowLeftIcon size={16} />
              Voltar ao Memorial
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.letterSection}>
        <div className="container">
          <div className="section-heading">
            <h2>Nossa Carta</h2>
          </div>

          <article className={styles.letterCard}>
            <p className={styles.letterText}>
              {MENSAGEM_FINAL_SURPRESA.textoPrincipal}
            </p>
            <p className={styles.signature}>
              {MENSAGEM_FINAL_SURPRESA.assinatura}
            </p>
          </article>
        </div>
      </section>

      <section className={styles.professorsSection}>
        <div className="container">
          <div className="section-heading">
            <h2>Professores Homenageados</h2>
          </div>

          <div className={styles.profGrid}>
            {PROFESSORES_HOMENAGEADOS.map((prof) => (
              <article key={prof.id} className={styles.profCard}>
                <div className={styles.profPhotoWrap}>
                  <img
                    src={prof.foto}
                    alt={`Foto de ${prof.nome}`}
                    className={styles.profPhoto}
                  />
                </div>
                <span className={styles.profTag}>{prof.destaque}</span>
                <h3 className={styles.profName}>{prof.nome}</h3>
                <p className={styles.profDisc}>{prof.disciplina}</p>
                <p className={styles.profTitle}>{prof.tituloCarinho}</p>
                <p className={styles.profMessage}>{prof.mensagem}</p>
                <blockquote className={styles.profQuote}>
                  {prof.fraseQueNuncaEsquecemos}
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.memoriesSection}>
        <div className="container">
          <div className="section-heading">
            <h2>Registros com Vocês</h2>
          </div>

          <div className={styles.memoriesGrid}>
            {featuredPhotos.map((foto) => (
              <figure key={foto.id} className={styles.memoryCard}>
                <img
                  src={foto.arquivo}
                  alt={foto.titulo}
                  className={styles.memoryImg}
                />
                <figcaption className={styles.memoryOverlay}>
                  <p className={styles.memoryTitle}>{foto.titulo}</p>
                  <p className={styles.memoryText}>{foto.legenda}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
