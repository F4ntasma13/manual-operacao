import { Suspense } from "react"
import ProcedimentosClient from "./ProcedimentosClient"

export default function ProcedimentosPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Carregando...</div>}>
      <ProcedimentosClient />
    </Suspense>
  )
}
