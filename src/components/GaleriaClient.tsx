"use client";

import React, { useState } from "react";
import type { FotoGaleria } from "@/data/turma";
import { CloseIcon } from "./Icons";
import styles from "./GaleriaClient.module.css";

interface GaleriaClientProps {
  fotos: FotoGaleria[];
}

const CATEGORIAS = ["Todas", "Turma", "Eventos", "Sala & Lab", "Aventuras"] as const;

export default function GaleriaClient({ fotos }: GaleriaClientProps) {
  const [categoria, setCategoria] = useState<(typeof CATEGORIAS)[number]>("Todas");
  const [selected, setSelected] = useState<FotoGaleria | null>(null);

  const filtered =
    categoria === "Todas"
      ? fotos
      : fotos.filter((foto) => foto.categoria === categoria);

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Filtrar fotos por categoria">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={categoria === cat}
            onClick={() => setCategoria(cat)}
            className={`${styles.filterBtn} ${
              categoria === cat ? styles.filterBtnActive : ""
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filtered.map((foto) => (
          <button
            key={foto.id}
            type="button"
            className={styles.card}
            onClick={() => setSelected(foto)}
            aria-label={`Abrir foto ${foto.titulo}`}
          >
            <div className={styles.imgWrap}>
              <img src={foto.arquivo} alt={foto.titulo} className={styles.img} />
              <span className={styles.badge}>
                {foto.categoria} • {foto.ano}
              </span>
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>{foto.titulo}</h3>
              <p className={styles.caption}>{foto.legenda}</p>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className={styles.lightbox}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.titulo}
        >
          <div className={styles.lightboxCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setSelected(null)}
              aria-label="Fechar foto"
            >
              <CloseIcon size={20} />
            </button>
            <img
              src={selected.arquivo}
              alt={selected.titulo}
              className={styles.lightboxImg}
            />
            <div className={styles.lightboxInfo}>
              <p className={styles.lightboxMeta}>
                {selected.categoria} • {selected.ano}
              </p>
              <h3 className={styles.lightboxTitle}>{selected.titulo}</h3>
              <p className={styles.lightboxText}>{selected.legenda}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
