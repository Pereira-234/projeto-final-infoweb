import React from "react";
import AlunosSection from "@/components/AlunosSection";
import { ALUNOS } from "@/data/turma";

export default function AlunosPage() {
  return (
    <AlunosSection
      alunos={ALUNOS}
      initialCount={ALUNOS.length}
      title="Todos os alunos"
      showDiatinf={true}
    />
  );
}
