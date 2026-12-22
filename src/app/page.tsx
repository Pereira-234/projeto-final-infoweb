import React from "react";
import Link from "next/link";
import AlunosSection from "@/components/AlunosSection";
import { ArrowRightIcon } from "@/components/Icons";
import {
  ALUNOS,
  GALERIA_FOTOS,
  LINHA_DO_TEMPO,
  SITE_CONFIG,
} from "@/data/turma";
import styles from "./page.module.css";

export default function HomePage() {
  const featuredFotos = GALERIA_FOTOS.filter((foto) => foto.destaque).slice(0, 4);

  return (
    <>
      {/* Hero principal baseado no mockup */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <p className={styles.heroEyebrow}>{SITE_CONFIG.heroSubtituloTopo}</p>
            <h1 className={styles.heroTitle}>{SITE_CONFIG.heroTitulo}</h1>
            <p className={styles.heroDesc}>{SITE_CONFIG.heroDescricao}</p>

            <div className={styles.heroActions}>
              <Link href="/projetos" className="btn-gold">
                Ver Projetos
              </Link>
              <Link href="/curso" className="btn-outline-light">
                Conhecer o Curso
              </Link>
            </div>
          </div>

          <div className={styles.heroPhotoCol}>
            <div className={styles.heroCircle}>
              <img
                src={SITE_CONFIG.heroFoto}
                alt={SITE_CONFIG.heroFotoAlt}
                className={styles.heroImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Seção "Nossos alunos" — grade 2x3 fiel ao mockup */}
      <AlunosSection alunos={ALUNOS} initialCount={6} />

      {/* Destaque de memórias reais da turma */}
      <section className={styles.photosBand}>
        <div className="container">
          <div className="section-heading">
            <h2>Nossas Memórias</h2>
          </div>

          <div className={styles.photosGrid}>
            {featuredFotos.map((foto) => (
              <Link
                key={foto.id}
                href="/galeria"
                className={styles.photoTile}
                aria-label={`Ver ${foto.titulo} na galeria`}
              >
                <img
                  src={foto.arquivo}
                  alt={foto.titulo}
                  className={styles.photoTileImg}
                />
                <div className={styles.photoTileOverlay}>
                  <p className={styles.photoTileTitle}>{foto.titulo}</p>
                  <p className={styles.photoTileYear}>
                    {foto.categoria} • {foto.ano}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.bandCta}>
            <Link href="/galeria" className="btn-gold">
              Abrir Galeria Completa
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Linha do tempo dos 4 anos */}
      <section className={styles.timelineSection}>
        <div className="container">
          <div className="section-heading">
            <h2>4 Anos em 4 Capítulos</h2>
          </div>

          <div className={styles.timelineGrid}>
            {LINHA_DO_TEMPO.map((marco) => (
              <article key={marco.ano} className={styles.timelineCard}>
                <div className={styles.timelineImgWrap}>
                  <img
                    src={marco.foto}
                    alt={`${marco.ano} - ${marco.titulo}`}
                    className={styles.timelineImg}
                  />
                </div>
                <div className={styles.timelineBody}>
                  <span className={styles.timelineYear}>{marco.ano}</span>
                  <h3 className={styles.timelineTitle}>{marco.titulo}</h3>
                  <p className={styles.timelineText}>{marco.descricao}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
