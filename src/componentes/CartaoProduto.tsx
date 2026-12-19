import type { Produto } from '../tipos'

type Props = {
  produto: Produto
  /** na prateleira o cartão tem largura fixa; na busca ocupa a coluna */
  largura?: 'prateleira' | 'cheia'
}

export function CartaoProduto({ produto, largura = 'prateleira' }: Props) {
  const tamanho = largura === 'prateleira' ? 'w-[150px] sm:w-[180px] lg:w-[210px]' : 'w-full'
  return (
    <a
      href={produto.link}
      target="_blank"
      rel="sponsored noopener"
      className={`group flex flex-col gap-2 ${tamanho}`}
    >
      <span className="block overflow-hidden rounded-xl bg-areia">
        <img
          src={produto.img}
          alt=""
          width={720}
          height={900}
          loading="lazy"
          decoding="async"
          className="block aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </span>
      <span className="text-[14px] leading-tight font-semibold group-hover:text-laranja-texto md:text-[15px]">
        {produto.nome}
      </span>
    </a>
  )
}
