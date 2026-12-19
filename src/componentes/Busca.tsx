type Props = { valor: string; onChange: (v: string) => void }

export function Busca({ valor, onChange }: Props) {
  return (
    <div role="search" className="md:max-w-md">
      <label className="flex items-center gap-2.5 rounded-xl bg-areia px-3.5 py-3 text-suave outline-laranja focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="sr-only">Procurar um achadinho</span>
        <input
          type="search"
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Procurar um achadinho"
          autoComplete="off"
          enterKeyHint="search"
          className="min-w-0 flex-1 appearance-none bg-transparent text-base text-tinta shadow-none outline-none focus-visible:outline-none placeholder:text-suave [&::-webkit-search-cancel-button]:hidden"
        />
        {valor && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="rounded-md px-1.5 text-sm font-semibold text-tinta"
          >
            Limpar
          </button>
        )}
      </label>
    </div>
  )
}
