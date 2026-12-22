import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/turma";
import { GitHubIcon, InstagramIcon, MailIcon } from "./Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.socials} aria-label="Redes sociais">
          <a
            href={SITE_CONFIG.redes.instagram}
            target="_blank"
            rel="noreferrer"
            className={styles.socialLink}
            aria-label="Instagram da turma"
          >
            <InstagramIcon size={28} />
          </a>
          <a
            href={SITE_CONFIG.redes.github}
            target="_blank"
            rel="noreferrer"
            className={styles.socialLink}
            aria-label="GitHub da turma"
          >
            <GitHubIcon size={28} />
          </a>
          <a
            href={SITE_CONFIG.redes.email}
            className={styles.socialLink}
            aria-label="E-mail da turma"
          >
            <MailIcon size={28} />
          </a>
        </div>

        <nav className={styles.links} aria-label="Links do rodapé">
          <Link href="/" className={styles.link}>
            Início
          </Link>
          <Link href="/projetos" className={styles.link}>
            Projetos
          </Link>
          <Link href="/galeria" className={styles.link}>
            Fotos
          </Link>
          <Link href="/alunos" className={styles.link}>
            Nosso time
          </Link>
          <Link href="/curso" className={styles.link}>
            O Curso
          </Link>
        </nav>
      </div>

      <div className={styles.bar}>
        <span>{SITE_CONFIG.copyright}</span>{" "}
        <Link
          href="/homenagem"
          className={styles.secretDot}
          title="✨"
          aria-label="Surpresa"
        >
          •
        </Link>{" "}
        <span>Feito com orgulho no IFRN</span>
      </div>
    </footer>
  );
}
