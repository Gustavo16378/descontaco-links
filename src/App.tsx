import { useMemo, useState } from 'react'
import type { Catalogo, Produto } from './tipos'
import dados from './dados/produtos.json'
import { Destaque } from './componentes/Destaque'
import { PrateleiraLinha } from './componentes/PrateleiraLinha'
import { Busca } from './componentes/Busca'
import { CartaoProduto } from './componentes/CartaoProduto'

const INSTAGRAM = 'https://www.instagram.com/descontacobr.oficial/'
const TIKTOK = 'https://www.tiktok.com/@descontacobr.oficial'

const semAcento = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function App() {
  const catalogo = dados as Catalogo
  const [termo, setTermo] = useState('')

  const destaque = useMemo<Produto | undefined>(() => {
    return (
      catalogo.produtos.find((p) => p.id === catalogo.destaque) ??
      catalogo.produtos[0]
    )
  }, [catalogo])

  const resultados = useMemo(() => {
    const q = semAcento(termo.trim())
    if (!q) return []
    return catalogo.produtos.filter((p) =>
      semAcento(`${p.nome} ${p.gancho ?? ''}`).includes(q),
    )
  }, [catalogo, termo])

  const buscando = termo.trim().length > 0

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8 md:py-6">
        <a
          href="/"
          className="font-titulo text-[30px] leading-none text-laranja-texto italic md:text-[38px]"
          style={{ fontWeight: 900 }}
        >
          descontaço
        </a>
        <nav aria-label="Redes do Descontaço" className="flex gap-5 text-sm font-semibold md:text-base">
          <a href={INSTAGRAM} target="_blank" rel="noopener" className="hover:text-laranja-texto">
            Instagram
          </a>
          <a href={TIKTOK} target="_blank" rel="noopener" className="hover:text-laranja-texto">
            TikTok
          </a>
        </nav>
      </header>

      <main>
        {destaque && !buscando && <Destaque produto={destaque} />}

        <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8 md:pt-10">
          <Busca valor={termo} onChange={setTermo} />
        </div>

        {buscando && (
          <section aria-label="Resultado da busca" className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
            {resultados.length > 0 ? (
              <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
                {resultados.map((p) => (
                  <li key={p.id}>
                    <CartaoProduto produto={p} largura="cheia" />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-12 text-center text-suave">
                Nenhum achadinho com “{termo.trim()}”. Tenta outra palavra.
              </p>
            )}
          </section>
        )}

        {!buscando &&
          catalogo.prateleiras.map((pr) => {
            const itens = catalogo.produtos.filter((p) => p.categorias.includes(pr.categoria))
            if (itens.length === 0) return null
            return <PrateleiraLinha key={pr.categoria} titulo={pr.titulo} produtos={itens} />
          })}

        <section className="mx-auto mt-12 max-w-6xl px-5 md:mt-16 md:px-8">
          <div className="rounded-2xl bg-laranja px-5 py-6 text-[#1A0A00] md:flex md:items-center md:justify-between md:px-10 md:py-8">
            <h2 className="font-titulo text-[30px] leading-[.95] italic md:text-[40px]" style={{ fontWeight: 900 }}>
              Viu no vídeo e não achou aqui?
            </h2>
            <p className="mt-2 max-w-sm text-[15px] leading-snug text-[#3A1E00] md:mt-0 md:text-base">
              Comenta EU QUERO no post que o link chega no seu direct.
            </p>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pt-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] text-[13px] leading-relaxed text-suave md:px-8">
        <p className="max-w-xl">
          Os links são de afiliado do Mercado Livre: você paga o mesmo preço e o Descontaço ganha
          uma comissão pequena. O preço muda toda hora, então confere no anúncio antes de comprar.
        </p>
        <p className="mt-2">
          Atualizado em {catalogo.atualizado.split('-').reverse().join('/')}
        </p>
        <p className="mt-4 font-semibold text-tinta">
          Desenvolvido por{' '}
          <a href="https://gustavodev.dev" target="_blank" rel="noopener" className="underline-offset-2 hover:underline">
            GDEV TECH
          </a>
        </p>
      </footer>
    </div>
  )
}
