"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/data/turma";
import { CloseIcon, MenuIcon, UserIcon } from "./Icons";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/", label: "A Turma" },
  { href: "/curso", label: "O Curso" },
  { href: "/galeria", label: "Fotos" },
  { href: "/projetos", label: "Projetos" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label="Página inicial Infoweb">
            <span className={styles.logoWrap}>
              <img
                src="/images/infoweb-logo.svg"
                alt="Logo Infoweb"
                width={40}
                height={40}
              />
            </span>
            <span className={styles.brandText}>{SITE_CONFIG.marca}</span>
          </Link>

          <nav className={styles.nav} aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.actions}>
            {/* Gatilho discreto para a surpresa dos professores (/homenagem) */}
            <Link
              href="/homenagem"
              className={styles.iconBtn}
              title="Acesso da turma"
              aria-label="Acesso da turma"
            >
              <UserIcon size={20} />
            </Link>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className={styles.drawerBackdrop}
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de páginas"
        >
          <aside className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerTop}>
              <span className={styles.drawerTitle}>{SITE_CONFIG.turma}</span>
              <button
                type="button"
                className={styles.menuBtn}
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
              >
                <CloseIcon size={22} />
              </button>
            </div>

            <nav className={styles.drawerLinks} aria-label="Links do menu lateral">
              <Link href="/" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                Início / A Turma
              </Link>
              <Link href="/curso" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                O Curso (Infoweb)
              </Link>
              <Link href="/alunos" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                Nossos Alunos
              </Link>
              <Link href="/galeria" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                Galeria de Fotos
              </Link>
              <Link href="/projetos" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                Projetos da Turma
              </Link>
              <Link href="/homenagem" className={styles.drawerLink} onClick={() => setDrawerOpen(false)}>
                Espaço Especial
              </Link>
            </nav>

            <div className={styles.drawerHint}>
              {SITE_CONFIG.instituicao} — Memorial dos 4 anos de curso (2023–2026).
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
