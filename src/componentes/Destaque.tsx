import type { Produto } from '../tipos'

export function Destaque({ produto }: { produto: Produto }) {
  return (
    <section aria-label="Achadinho do vídeo de hoje" className="md:mx-auto md:max-w-6xl md:px-8">
      <a
        href={produto.link}
        target="_blank"
        rel="sponsored noopener"
        className="group relative block overflow-hidden md:grid md:grid-cols-[minmax(0,440px)_1fr] md:items-end md:gap-12 md:overflow-visible"
      >
        <div className="relative md:overflow-hidden md:rounded-3xl">
          <img
            src={produto.img}
            alt={produto.nome}
            width={720}
            height={900}
            fetchPriority="high"
            className="block aspect-[4/5] w-full object-cover md:transition-transform md:duration-500 md:group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[rgba(20,12,6,.92)] from-30% to-transparent md:hidden"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-5 pb-6 text-white md:static md:px-0 md:pb-4 md:text-tinta">
          <span className="text-sm font-semibold text-amarelo md:text-base md:text-laranja-texto">
            No vídeo de hoje
          </span>
          <span
            className="font-titulo text-[48px] leading-[.86] italic md:text-[88px] md:leading-[.84]"
            style={{ fontWeight: 900 }}
          >
            {produto.nome}
          </span>
          {produto.gancho && (
            <span className="hidden max-w-md text-lg leading-snug text-suave md:block">{produto.gancho}</span>
          )}
          <span className="mt-1 self-start rounded-xl bg-laranja px-6 py-3.5 text-base font-extrabold text-[#1A0A00] md:mt-4 md:px-8 md:py-4 md:text-lg md:group-hover:bg-[#FF8F26]">
            Quero o link
          </span>
        </div>
      </a>
    </section>
  )
}
