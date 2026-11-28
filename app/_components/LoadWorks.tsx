import Link from "next/link";
import { getAllWorks } from "../../db/data";

export default async function LoadWorks() {
  const works = await getAllWorks();
  return (
    <>
    {works.map((work) => (
      <div className="card" key={work.id}>
        <Link href={`/works/${work.id}`}>
          <img src={work.coverUrl} alt="書影" />
        </Link>
        <Link href={`/works/${work.id}`}><h3>{work.title}</h3></Link>
        <Link href="/"><p>著者名</p></Link>
      </div>
    ))}
    </>
  )
}
