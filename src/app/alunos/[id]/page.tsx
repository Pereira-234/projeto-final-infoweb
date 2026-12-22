import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ALUNOS } from "@/data/turma";
import { ArrowLeftIcon, GitHubIcon, InstagramIcon } from "@/components/Icons";
import styles from "./page.module.css";

interface AlunoPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return ALUNOS.map((aluno) => ({ id: aluno.id }));
}

export default async function AlunoDetalhePage({ params }: AlunoPageProps) {
  const { id } = await params;
  const aluno = ALUNOS.find((item) => item.id === id);

  if (!aluno) {
    notFound();
  }

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <Link href="/#nossos-alunos" className={styles.backLink}>
            <ArrowLeftIcon size={16} />
            Voltar para Nossos alunos
          </Link>

          <div className={styles.profileHeader}>
            <div className={styles.avatarWrap}>
              <img
                src={aluno.foto}
                alt={`Foto de ${aluno.nome}`}
                className={styles.avatar}
              />
            </div>

            <div>
              <p className={styles.eyebrow}>Integrante • Infoweb 2023.1</p>
              <h1 className={styles.name}>{aluno.nome}</h1>
              <p className={styles.vulgo}>Vulgo: {aluno.vulgo}</p>
              <div className={styles.skills}>
                {aluno.habilidades.map((skill) => (
                  <span key={skill} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={`container ${styles.grid}`}>
          <article className={styles.card}>
            <h2 className={styles.cardTitle}>Sobre nos 4 anos de IF</h2>
            <p className={styles.text}>{aluno.bioCompleta}</p>
            <blockquote className={styles.quote}>{aluno.fraseMarcante}</blockquote>
          </article>

          <aside className={styles.card}>
            <h2 className={styles.cardTitle}>Destaques</h2>

            <div className={styles.metaGroup}>
              <p className={styles.metaLabel}>Momento favorito</p>
              <p className={styles.metaValue}>{aluno.momentoFavorito}</p>
            </div>

            <div className={styles.metaGroup}>
              <p className={styles.metaLabel}>Projeto marcante</p>
              <p className={styles.metaValue}>{aluno.projetoDestaque}</p>
            </div>

            {(aluno.instagram || aluno.github) && (
              <div className={styles.socialRow}>
                {aluno.instagram && (
                  <a
                    href={aluno.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-purple"
                  >
                    <InstagramIcon size={16} />
                    Instagram
                  </a>
                )}
                {aluno.github && (
                  <a
                    href={aluno.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold"
                  >
                    <GitHubIcon size={16} />
                    GitHub
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
