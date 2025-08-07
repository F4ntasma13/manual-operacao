import SectorDetailClient from "./SectorDetailClient"

export async function generateStaticParams() {
  const slugs = [
    "suporte-tecnico",
    "sac",
    "financeiro", 
    "cadastro",
    "tecnicos-campo",
    "noc",
    "seguranca",
    "recursos-humanos"
  ]

  return slugs.map((slug) => ({ slug }))
}

export default function Page({ params }: { params: { slug: string } }) {
  return <SectorDetailClient params={params} />
}
