import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Pagination from '../../components/ui/Pagination'

const numeros = (page, totalPages) => {
  render(<Pagination page={page} totalPages={totalPages} total={totalPages * 5} onPageChange={() => {}} />)
  return screen.getAllByRole('button').map((b) => b.textContent.trim()).filter((t) => /^\d+$/.test(t))
}

describe('Pagination', () => {
  it('con muchas páginas muestra solo primera, última y vecinas', () => {
    expect(numeros(6, 140)).toEqual(['1', '4', '5', '6', '7', '8', '140'])
    expect(screen.getAllByText('…')).toHaveLength(2)
  })

  it('al inicio no repite ni deja huecos de una página', () => {
    expect(numeros(1, 140)).toEqual(['1', '2', '3', '140'])
  })

  it('con pocas páginas las muestra todas', () => {
    expect(numeros(3, 5)).toEqual(['1', '2', '3', '4', '5'])
    expect(screen.queryByText('…')).toBeNull()
  })
})
