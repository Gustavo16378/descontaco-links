export type Produto = {
  id: string
  nome: string
  gancho?: string
  categorias: string[]
  img: string
  link: string
  postado: string
}

export type Prateleira = {
  titulo: string
  categoria: string
}

export type Catalogo = {
  atualizado: string
  destaque?: string
  prateleiras: Prateleira[]
  produtos: Produto[]
}
