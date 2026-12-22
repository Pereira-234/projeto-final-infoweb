import React from "react";
import { PROJETOS } from "@/data/turma";
import styles from "./page.module.css";

export default function ProjetosPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>Vitrine de Conclusão • DIATINF</p>
          <h1 className={styles.title}>Nossos Projetos</h1>
          <p className={styles.subtitle}>
            Uma seleção dos projetos desenvolvidos pela turma INFOWEB 2023.1 ao
            longo dos 4 anos de formação técnica integrada.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            {PROJETOS.map((projeto) => (
              <article key={projeto.id} className={styles.card}>
                <div className={styles.imgWrap}>
                  <img
                    src={projeto.imagem}
                    alt={projeto.titulo}
                    className={styles.img}
                  />
                </div>
                <div className={styles.body}>
                  <div className={styles.meta}>
                    <span>{projeto.categoria}</span>
                    <span>{projeto.ano}</span>
                  </div>
                  <h2 className={styles.cardTitle}>{projeto.titulo}</h2>
                  <p className={styles.text}>{projeto.resumo}</p>
                  <p className={styles.authors}>Autores: {projeto.autores}</p>
                  <div className={styles.techs}>
                    {projeto.tecnologias.map((tech) => (
                      <span key={tech} className={styles.tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="diatinf-source">
            <span>Fonte:</span>
            <span className="diatinf-mark">DIATINF</span>
          </div>
        </div>
      </section>
    </>
  );
}
