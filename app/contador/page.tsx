import Contador from "@/components/Contador/Contador";

export default function ContadorPage() {
  return (
    <>
      <h2>Contador</h2>
      <p>Valor entre 0 e 10, guardado no localStorage.</p>
      <Contador />
    </>
  );
}