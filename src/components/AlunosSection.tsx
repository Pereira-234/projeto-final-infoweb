"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Aluno } from "@/data/turma";
import { ArrowRightIcon } from "./Icons";
import styles from "./AlunosSection.module.css";

interface AlunosSectionProps {
  alunos: Aluno[];
  initialCount?: number;
  title?: string;
  showDiatinf?: boolean;
  showAllPageLink?: boolean;
}

export default function AlunosSection({
  alunos,
  initialCount = 6,
  title = "Nossos alunos",
  showDiatinf = true,
  showAllPageLink = false,
}: AlunosSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const visibleAlunos = expanded ? alunos : alunos.slice(0, initialCount);
  const hasMore = alunos.length > initialCount;

  return (
    <section className={styles.section} id="nossos-alunos">
      <div className="container">
        <div className="section-heading">
          <h2>{title}</h2>
        </div>

        <div className={styles.grid}>
          {visibleAlunos.map((aluno) => (
            <article key={aluno.id} className={styles.card}>
              <div className={styles.content}>
                <h3 className={styles.name}>{aluno.nome}</h3>
                <p className={styles.vulgo}>Vulgo: {aluno.vulgo}</p>
                <p className={styles.desc}>{aluno.descricaoCurta}</p>
                <Link href={`/alunos/${aluno.id}`} className="btn-purple">
                  Página completa
                  <ArrowRightIcon size={15} />
                </Link>
              </div>

              <div className={styles.avatarWrap}>
                <img
                  src={aluno.foto}
                  alt={`Foto de ${aluno.nome}`}
                  className={styles.avatar}
                />
              </div>
            </article>
          ))}
        </div>

        <div className={styles.moreWrap}>
          {hasMore && (
            <button
              type="button"
              className="btn-purple"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Mostrar menos" : "Ver mais"}
            </button>
          )}
          {showAllPageLink && (
            <Link href="/alunos" className="btn-gold">
              Ver página de alunos
            </Link>
          )}
        </div>

        {showDiatinf && (
          <div className="diatinf-source">
            <span className="diatinf-mark">DIATINF</span>
          </div>
        )}
      </div>
    </section>
  );
}
