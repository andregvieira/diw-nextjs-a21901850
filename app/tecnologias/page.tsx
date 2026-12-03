import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard";
import { Tecnologia } from "@/models/interfaces";

export default function TecnologiasPage() {
  const lista: Tecnologia[] = JSON.parse(JSON.stringify(tecnologias));

  return (
    <>
      <h2>Tecnologias Exploradas</h2>

      <section className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {lista.map((tecnologia, index) => (
          <TecnologiaCard
            key={index}
            index={index}
            title={tecnologia.title}
            image={tecnologia.image}
            rating={tecnologia.rating}
          />
        ))}
      </section>
    </>
  );
}