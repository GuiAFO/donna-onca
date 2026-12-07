import { describe, it, expect } from 'vitest'
import { stripTamanho, parseValor, formatBRL } from './format'

describe('parseValor', () => {
  it('entende a vírgula decimal brasileira', () => {
    expect(parseValor('21,50')).toBe(21.5)
  })
  it('aceita R$ e espaços', () => {
    expect(parseValor('R$ 22')).toBe(22)
  })
  it('entende ponto como decimal quando não há vírgula', () => {
    expect(parseValor('21.50')).toBe(21.5)
  })
  it('entende ponto de milhar junto com vírgula decimal', () => {
    expect(parseValor('1.234,56')).toBe(1234.56)
  })
  it('vazio e texto inválido viram null', () => {
    expect(parseValor('')).toBeNull()
    expect(parseValor('   ')).toBeNull()
    expect(parseValor('abc')).toBeNull()
  })
})

describe('stripTamanho', () => {
  it('remove o tamanho do fim da descrição', () => {
    expect(stripTamanho('Tanga Embutida M')).toBe('Tanga Embutida')
    expect(stripTamanho('Calcinha 42')).toBe('Calcinha')
    expect(stripTamanho('Conjunto GG')).toBe('Conjunto')
  })
  it('não mexe quando a última palavra não é um tamanho', () => {
    expect(stripTamanho('Tanga Fio Dental')).toBe('Tanga Fio Dental')
  })
  it('mantém uma palavra única mesmo que ela seja um tamanho', () => {
    expect(stripTamanho('M')).toBe('M')
  })
})

describe('formatBRL', () => {
  it('formata como moeda brasileira', () => {
    const s = formatBRL(21.5)
    expect(s).toContain('R$')
    expect(s).toContain('21,50')
  })
  it('null vira string vazia', () => {
    expect(formatBRL(null)).toBe('')
  })
})
