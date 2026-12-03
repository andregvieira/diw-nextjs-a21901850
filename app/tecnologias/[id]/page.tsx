"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";
import { Tecnologia } from "@/models/interfaces";

export default function TecnologiaPage() {
  const params = useParams();
  const id = Number(params.id);
  const lista: Tecnologia[] = JSON.parse(JSON.stringify(tecnologias));
  const tecnologia = lista[id];

  if (!tecnologia) {
    return <p>Tecnologia não encontrada.</p>;
  }

  return (
    <>
      <TecnologiaDetailsCard
        title={tecnologia.title}
        image={tecnologia.image}
        description={tecnologia.description}
        rating={tecnologia.rating}
      />
      <Link href="/tecnologias" className="hover:underline">
        ← Voltar às tecnologias
      </Link>
    </>
  );
}