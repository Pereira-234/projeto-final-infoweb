import React from "react";
import GaleriaClient from "@/components/GaleriaClient";
import { GALERIA_FOTOS } from "@/data/turma";
import styles from "./page.module.css";

export default function GaleriaPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.eyebrow}>INFOWEB 2023.1 • 2023 – 2026</p>
          <h1 className={styles.title}>Galeria de Fotos</h1>
          <p className={styles.subtitle}>
            Clique em qualquer foto para abrir em tela cheia. Todos os registros
            reais que contam a nossa história no IFRN.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <GaleriaClient fotos={GALERIA_FOTOS} />
        </div>
      </section>
    </>
  );
}
