"use client";

import { useState } from "react";

export default function InputEcho() {
  const [texto, setTexto] = useState("");

  return (
    <section className="m-3 rounded-xl bg-blue-300 p-4">
      <h3 className="font-bold">Input de texto</h3>
      <input
        type="text"
        placeholder="Escreva algo..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="mt-2 rounded bg-white px-3 py-2"
      />
      <p>Texto digitado: {texto}</p>
    </section>
  );
}