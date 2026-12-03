"use client";

import { useState } from "react";

export default function Tarefas() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [tarefas, setTarefas] = useState<string[]>([]);
  const [indiceEditar, setIndiceEditar] = useState<number | null>(null);
  const [textoEditar, setTextoEditar] = useState("");

  function adicionarTarefa() {
    if (novaTarefa.trim() === "") return;
    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa("");
  }

  function apagarTarefa(index: number) {
    setTarefas(tarefas.filter((_, i) => i !== index));
  }

  function editarTarefa(index: number) {
    setIndiceEditar(index);
    setTextoEditar(tarefas[index]);
  }

  function guardarTarefa(index: number) {
    setTarefas(tarefas.map((tarefa, i) => (i === index ? textoEditar : tarefa)));
    setIndiceEditar(null);
  }

  return (
    <section className="m-3 rounded-xl bg-blue-300 p-4">
      <h3 className="font-bold">Lista de Tarefas</h3>
      <input
        type="text"
        placeholder="Nova tarefa..."
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
        className="mt-2 rounded bg-white px-3 py-2"
      />
      <button
        onClick={adicionarTarefa}
        className="ml-2 cursor-pointer rounded bg-white px-3 py-2 font-bold hover:bg-gray-200"
      >
        Inserir
      </button>

      <ul>
        {tarefas.map((tarefa, index) => (
          <li key={index}>
            {indiceEditar === index ? (
              <>
                <input
                  type="text"
                  value={textoEditar}
                  onChange={(e) => setTextoEditar(e.target.value)}
                  className="rounded bg-white px-2 py-1"
                />
                <button
                  onClick={() => guardarTarefa(index)}
                  className="ml-2 cursor-pointer hover:underline"
                >
                  Guardar
                </button>
              </>
            ) : (
              <>
                {tarefa}
                <button
                  onClick={() => editarTarefa(index)}
                  className="ml-2 cursor-pointer hover:underline"
                >
                  Editar
                </button>
                <button
                  onClick={() => apagarTarefa(index)}
                  className="ml-2 cursor-pointer hover:underline"
                >
                  Apagar
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}