import Image from "next/image";
import { Product } from "@/models/interfaces";

interface ProdutoDetalheProps {
  produto: Product;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  return (
    <article className="m-3 flex flex-col items-center gap-3 rounded-xl bg-white p-6 text-center shadow">
      <Image
        src={`https://deisishop.pw.deisi.ulusofona.pt${produto.image}`}
        alt={produto.title}
        width={250}
        height={250}
      />
      <h2>{produto.title}</h2>
      <p className="text-sm text-gray-500">{produto.category}</p>
      <p>{produto.description}</p>
      <p className="text-xl font-bold">{Number(produto.price).toFixed(2)} €</p>
      <p>
        ⭐ {produto.rating.rate} ({produto.rating.count} avaliações)
      </p>
    </article>
  );
}