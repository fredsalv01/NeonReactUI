/**
 * Molecule: Pagination
 * Control de paginación reutilizable.
 */

// 1 … 4 5 [6] 7 8 … 140 — primera, última y 2 vecinas de la actual.
// Si el salto es de una sola página se muestra el número en vez de "…".
const paginas = (page, total) => {
  const nums = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, total])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b)
  const out = []
  nums.forEach((n, i) => {
    const gap = i ? n - nums[i - 1] : 1
    if (gap === 2) { out.push(n - 1) } else if (gap > 2) { out.push(`…${n}`) }
    out.push(n)
  })
  return out
}

/**
 * @param {{
 *   page: number,
 *   totalPages: number,
 *   total: number,
 *   onPageChange: (p: number) => void,
 * }} props
 */
const Pagination = ({ page, totalPages, total, onPageChange }) => {
  if (totalPages <= 1) return null

  return (
    <div className="card flex items-center justify-between px-4 sm:px-5 py-3 gap-3 flex-wrap">
      {/* Result count — abbreviated on mobile */}
      <span className="text-xs text-gs-muted font-mono whitespace-nowrap">
        <span className="hidden sm:inline">Página </span>
        <strong className="text-gs-text">{page}</strong>
        <span className="text-gs-muted"> / {totalPages}</span>
        <span className="hidden sm:inline">
          {' '}· {total} resultado{total !== 1 ? 's' : ''}
        </span>
      </span>

      <div className="flex gap-1 sm:gap-1.5 items-center">
        <button
          className="pgbtn"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          ← <span className="hidden sm:inline">Ant.</span>
        </button>

        {/* Numbered buttons — desktop only */}
        <div className="hidden sm:flex gap-1 items-center">
          {paginas(page, totalPages).map((n) =>
            typeof n === 'string' ? (
              <span key={n} className="px-1 text-xs text-gs-muted select-none">…</span>
            ) : (
              <button
                key={n}
                className={`pgbtn ${page === n ? 'pgbtn-active' : ''}`}
                aria-current={page === n ? 'page' : undefined}
                onClick={() => onPageChange(n)}
              >
                {n}
              </button>
            ),
          )}
        </div>

        {/* Current page pill — mobile only */}
        <span className="sm:hidden px-3 py-1 rounded-md text-xs font-semibold
                         bg-gs-accent text-gs-bg border border-gs-accent select-none">
          {page}
        </span>

        <button
          className="pgbtn"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          <span className="hidden sm:inline">Sig. </span>→
        </button>
      </div>
    </div>
  )
}

export default Pagination
