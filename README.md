# Memorial INFOWEB 2023.1 — IFRN

Site de conclusão dos 4 anos do curso Técnico Integrado em Informática para Internet (**2023–2026**), desenvolvido com **Next.js (App Router), TypeScript, JavaScript, HTML5 e CSS3 (CSS Modules)**.

Por fora, funciona como um memorial acadêmico completo da turma (com capa, alunos, página do curso, galeria de fotos reais e vitrine de projetos). Escondida de forma discreta, existe a **página surpresa de homenagem aos professores homenageados** (`/homenagem`), com tela de suspense, chuva de confetes em JavaScript puro, carta da turma e cards personalizados!

---

## Como rodar o projeto

1. Abra o terminal na pasta do projeto:
   ```bash
   cd projeto-final-infoweb
   ```

2. Instale as dependências (só precisa na primeira vez):
   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra no navegador:
   ```
   http://localhost:3000
   ```

Para gerar a versão final de produção:
```bash
npm run build
npm start
```

---

## Como trocar as fotos pelas fotos reais

Todas as imagens do site ficam dentro de **`public/images/`**, organizadas por pasta:

| O que trocar | Onde salvar a foto | Onde alterar o caminho |
| --- | --- | --- |
| **Foto circular principal (capa)** | `public/images/turma/` | `SITE_CONFIG.heroFoto` em `src/data/turma.ts` |
| **Fotos individuais dos alunos** | `public/images/alunos/` | Campo `foto` de cada item em `ALUNOS` (`src/data/turma.ts`) |
| **Fotos dos professores homenageados** | `public/images/professores/` | Campo `foto` de cada item em `PROFESSORES_HOMENAGEADOS` (`src/data/turma.ts`) |
| **Fotos da galeria da turma** | `public/images/turma/` | Campo `arquivo` de cada item em `GALERIA_FOTOS` (`src/data/turma.ts`) |
| **Capas dos projetos** | `public/images/projetos/` | Campo `imagem` de cada item em `PROJETOS` (`src/data/turma.ts`) |

### Exemplo rápido (trocar foto de um aluno)

1. Coloque o arquivo `joao.jpg` dentro de:
   ```
   public/images/alunos/joao.jpg
   ```
2. Abra o arquivo `src/data/turma.ts` e altere:
   ```ts
   {
     id: "joao-silva",
     nome: "João Silva",
     vulgo: "Jão do CSS",
     foto: "/images/alunos/joao.jpg",
     ...
   }
   ```
   *(Repare que no código **não** se escreve `public/`, apenas `/images/...`!)*

As **8 fotos reais da turma** que já estavam na raiz do repositório foram copiadas automaticamente para `public/images/turma/` com nomes organizados (os arquivos originais na raiz foram preservados).

---

## Como revelar a surpresa ao vivo

Existem 3 formas discretas de chegar na homenagem:
1. Clicar no **ícone de usuário** no canto superior direito da barra de navegação.
2. Clicar no pontinho **`•`** discreto no rodapé roxo.
3. Acessar diretamente **`http://localhost:3000/homenagem`**.

Ao abrir, uma tela de suspense aparece primeiro. Quando todos os professores estiverem olhando, basta clicar em **"Revelar a Surpresa"** para disparar a chuva de confetes e mostrar a carta e os cards dos homenageados!

---

## Estrutura principal

```text
public/images/
  turma/          -> 8 fotos reais da turma + capa hero
  alunos/         -> fotos individuais dos alunos (adicione aqui)
  professores/    -> fotos dos professores homenageados (adicione aqui)
  projetos/       -> capas dos projetos (opcional)
src/
  app/
    page.tsx            -> Página inicial (A Turma + Nossos alunos + Memórias + Linha do tempo)
    curso/page.tsx      -> Página O Curso (O que é?, carga horária, atuações)
    alunos/page.tsx     -> Lista completa de alunos
    alunos/[id]/        -> Página individual de cada aluno ("Página completa →")
    galeria/page.tsx    -> Galeria com filtros e visualização em tela cheia
    projetos/page.tsx   -> Vitrine de projetos
    homenagem/page.tsx  -> Página surpresa para os professores
  components/           -> Navbar, Footer, AlunosSection, GaleriaClient, HomenagemClient
  data/turma.ts         -> ARQUIVO CENTRAL com todos os textos, nomes e caminhos das fotos
  lib/confetti.js       -> Animação de confetes em JavaScript puro (HTML5 Canvas)
```
