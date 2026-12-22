import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/turma";
import styles from "./page.module.css";

export default function CursoPage() {
  const { curso } = SITE_CONFIG;

  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div>
            <p className={styles.heroEyebrow}>{SITE_CONFIG.heroSubtituloTopo}</p>
            <h1 className={styles.heroTitle}>{SITE_CONFIG.heroTitulo}</h1>
            <p className={styles.heroDesc}>
              {SITE_CONFIG.heroDescricao}
            </p>
            <Link href="/projetos" className="btn-gold">
              Ver Projetos
            </Link>
          </div>

          <div className={styles.wordmarkBox} aria-hidden="true">
            <span className={styles.wordmark}>INFOWEB</span>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className="container">
          <div className="section-heading">
            <h2>{curso.titulo}</h2>
          </div>

          <div className={styles.grid}>
            <div className={`${styles.column} ${styles.timelineCol}`}>
              <div className={styles.cardWrap}>
                <span className={styles.dot} aria-hidden="true" />
                <article className={styles.card}>
                  <p className={styles.cardText}>{curso.descricao}</p>
                </article>
              </div>

              <div className={styles.cardWrap}>
                <span className={styles.dot} aria-hidden="true" />
                <article className={styles.card}>
                  <h3 className={styles.cardTitle}>Possibilidades de atuação</h3>
                  <ul className={styles.list}>
                    {curso.atuacoes.map((item) => (
                      <li key={item} className={styles.listItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </div>

            <div className={styles.column}>
              <article className={styles.card}>
                <p className={styles.statText}>
                  Carga horária: {curso.cargaHoraria}
                </p>
                <p className={styles.statText}>Duração: {curso.duracao}</p>
              </article>

              <article className={styles.card}>
                <h3 className={styles.cardTitle}>Como entrar no curso?</h3>
                <p className={styles.cardText}>{curso.comoEntrar}</p>
              </article>
            </div>
          </div>

          <div className="diatinf-source">
            <span>Fonte:</span>
            <span className="diatinf-mark">{curso.fonte}</span>
          </div>
        </div>
      </section>
    </>
  );
}
