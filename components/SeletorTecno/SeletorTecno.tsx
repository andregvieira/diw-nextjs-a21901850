"use client";

import { useState } from "react";
import tecnologias from "@/app/data/tecnologias.json";

export default function SeletorTecno() {
  const [tecnologia, setTecnologia] = useState("");

  return (
    <section className="m-3 rounded-xl bg-blue-300 p-4">
      <h3 className="font-bold">Selecione uma tecnologia</h3>
      <select
        value={tecnologia}
        onChange={(e) => setTecnologia(e.target.value)}
        className="mt-2 rounded bg-white px-3 py-2"
      >
        <option value="">Selecione uma tecnologia</option>
        {tecnologias.map((t, index) => (
          <option key={index} value={t.title}>
            {t.title}
          </option>
        ))}
      </select>
      <p>Tecnologia escolhida: {tecnologia}</p>
    </section>
  );
}