import { describe, it, expect } from 'vitest'
import { hojeISO, dataLonga, dataCurta, somarMeses, montarParcelas } from './fiado'

// valores das parcelas em centavos inteiros (comparação exata, sem float frágil)
const centavos = (ps: { valor: number }[]) => ps.map((p) => Math.round(p.valor * 100))

describe('somarMeses', () => {
  it('soma meses simples', () => {
    expect(somarMeses('2026-01-15', 1)).toBe('2026-02-15')
  })
  it('vira o ano', () => {
    expect(somarMeses('2026-12-10', 1)).toBe('2027-01-10')
  })
  it('dia 31 em mês curto cai no último dia do mês (2026 não é bissexto)', () => {
    expect(somarMeses('2026-01-31', 1)).toBe('2026-02-28')
  })
  it('k = 0 devolve a mesma data', () => {
    expect(somarMeses('2026-05-20', 0)).toBe('2026-05-20')
  })
})

describe('dataLonga / dataCurta', () => {
  it('formatam a data ISO', () => {
    expect(dataLonga('2026-12-27')).toBe('27/12/2026')
    expect(dataCurta('2026-12-27')).toBe('27/12')
  })
})

describe('hojeISO', () => {
  it('tem o formato YYYY-MM-DD', () => {
    expect(hojeISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('montarParcelas', () => {
  it('sem entrada: divide e joga o resto na última, somando o total exato', () => {
    const ps = montarParcelas(100, 3, '2026-02-10', '2026-01-10', false)
    expect(centavos(ps)).toEqual([3333, 3333, 3334]) // soma = 10000
    expect(ps.every((p) => !p.paga)).toBe(true)
    expect(ps.map((p) => p.vencimento)).toEqual([
      '2026-02-10',
      '2026-03-10',
      '2026-04-10',
    ])
  })

  it('divisão exata não deixa resto', () => {
    const ps = montarParcelas(90, 3, '2026-02-01', '2026-01-01', false)
    expect(centavos(ps)).toEqual([3000, 3000, 3000])
  })

  it('com entrada: a 1ª é paga na data da venda; as demais começam no primeiro vencimento', () => {
    const ps = montarParcelas(100, 3, '2026-02-10', '2026-01-10', true)
    expect(ps[0]).toEqual({ vencimento: '2026-01-10', valor: 33.33, paga: true })
    expect(ps[1].vencimento).toBe('2026-02-10')
    expect(ps[2].vencimento).toBe('2026-03-10')
    expect(ps[1].paga).toBe(false)
    expect(centavos(ps).reduce((s, c) => s + c, 0)).toBe(10000) // soma exata
  })

  it('1x: uma parcela única com o total', () => {
    const ps = montarParcelas(49.9, 1, '2026-02-10', '2026-01-10', false)
    expect(ps).toHaveLength(1)
    expect(centavos(ps)).toEqual([4990])
  })
})
