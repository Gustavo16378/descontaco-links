import type { Produto } from '../tipos'

export function Destaque({ produto }: { produto: Produto }) {
  return (
    <section aria-label="Achadinho do vídeo de hoje" className="lg:mx-auto lg:max-w-6xl lg:px-8">
      <a
        href={produto.link}
        target="_blank"
        rel="sponsored noopener"
        className="group relative block overflow-hidden lg:grid lg:grid-cols-[minmax(0,440px)_1fr] lg:items-end lg:gap-12 lg:overflow-visible"
      >
        <div className="relative lg:overflow-hidden lg:rounded-3xl">
          <img
            src={produto.img}
            alt={produto.nome}
            width={720}
            height={900}
            fetchPriority="high"
            className="block aspect-[4/5] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/5] lg:transition-transform lg:duration-500 lg:group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[rgba(20,12,6,.92)] from-30% to-transparent lg:hidden"
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2.5 px-5 pb-6 sm:px-8 sm:pb-8 text-white lg:static lg:px-0 lg:pb-4 lg:text-tinta">
          <span className="text-sm font-semibold text-amarelo lg:text-base lg:text-laranja-texto">
            No vídeo de hoje
          </span>
          <span
            className="font-titulo text-[48px] leading-[.86] italic sm:text-[64px] lg:text-[88px] lg:leading-[.84]"
            style={{ fontWeight: 900 }}
          >
            {produto.nome}
          </span>
          {produto.gancho && (
            <span className="hidden max-w-md text-lg leading-snug text-suave lg:block">{produto.gancho}</span>
          )}
          <span className="mt-1 self-start rounded-xl bg-laranja px-6 py-3.5 text-base font-extrabold text-[#1A0A00] lg:mt-4 lg:px-8 lg:py-4 lg:text-lg lg:group-hover:bg-[#FF8F26]">
            Quero o link
          </span>
        </div>
      </a>
    </section>
  )
}
