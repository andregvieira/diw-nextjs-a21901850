import Image from "next/image";
import Link from "next/link";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaCardProps {
  index: number;
  title: string;
  image: string;
  rating: number;
}

export default function TecnologiaCard({ index, title, image, rating }: TecnologiaCardProps) {
  return (
    <article className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 text-center shadow">
      <Link
        href={`/tecnologias/${index}`}
        className="flex flex-col items-center gap-2 hover:underline"
      >
        <Image src={`/tecnologias/${image}`} alt={`Logótipo de ${title}`} width={64} height={64} />
        <h3 className="font-bold">{title}</h3>
      </Link>
      <p className="text-yellow-500">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </p>
      <ContadorPersonalizado title={title} />
    </article>
  );
}