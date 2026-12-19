import { useEffect, useRef, useState } from 'react'
import type { Produto } from '../tipos'
import { CartaoProduto } from './CartaoProduto'

type Props = { titulo: string; produtos: Produto[] }

export function PrateleiraLinha({ titulo, produtos }: Props) {
  const trilho = useRef<HTMLUListElement>(null)
  const [podeVoltar, setPodeVoltar] = useState(false)
  const [podeAvancar, setPodeAvancar] = useState(false)

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    const atualizar = () => {
      setPodeVoltar(el.scrollLeft > 4)
      setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    }
    atualizar()
    el.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      el.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [produtos.length])

  const rolar = (sentido: 1 | -1) => {
    const el = trilho.current
    if (!el) return
    const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: sentido * el.clientWidth * 0.8, behavior: suave ? 'smooth' : 'auto' })
  }

  const idTitulo = `prateleira-${titulo.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <section aria-labelledby={idTitulo} className="mx-auto max-w-6xl pt-8 md:pt-12">
      <div className="flex items-end justify-between px-5 md:px-8">
        <h2 id={idTitulo} className="font-titulo text-[32px] leading-none italic md:text-[44px]" style={{ fontWeight: 900 }}>
          {titulo}
        </h2>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            onClick={() => rolar(-1)}
            disabled={!podeVoltar}
            aria-label={`Voltar na prateleira ${titulo}`}
            className="grid size-11 place-items-center rounded-full border-2 border-tinta transition-colors hover:bg-tinta hover:text-white disabled:border-areia disabled:text-[#B8AEA4] disabled:hover:bg-transparent"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button
            type="button"
            onClick={() => rolar(1)}
            disabled={!podeAvancar}
            aria-label={`Avançar na prateleira ${titulo}`}
            className="grid size-11 place-items-center rounded-full border-2 border-tinta transition-colors hover:bg-tinta hover:text-white disabled:border-areia disabled:text-[#B8AEA4] disabled:hover:bg-transparent"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={trilho}
        className="trilho mt-3 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:mt-5 md:scroll-px-8 md:gap-5 md:px-8"
      >
        {produtos.map((p) => (
          <li key={p.id} className="flex-none snap-start">
            <CartaoProduto produto={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}
