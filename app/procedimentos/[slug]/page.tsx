import ProcedureDetailClient from "./ProcedureDetailClient"

export async function generateStaticParams() {
  const slugs = [
    "atendimento-primeira-linha",
    "diagnostico-remoto",
    "negociacao-debitos",
    "instalacao-residencial",
    "cadastro-cliente",
    "monitoramento-rede",
    "reset-equipamentos",
    "cancelamento-servicos"
  ]
  return slugs.map((slug) => ({ slug }))
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProcedureDetailClient params={params} />
}
