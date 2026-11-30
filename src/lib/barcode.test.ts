import { describe, it, expect } from 'vitest'
import {
  somenteDigitos,
  digitoVerificadorEan13,
  ean13Valido,
  refFromEan,
  interpretarLeitura,
} from './barcode'

describe('somenteDigitos', () => {
  it('mantém só os dígitos', () => {
    expect(somenteDigitos('7 000000 01212 9')).toBe('7000000012129')
    expect(somenteDigitos('abc123def')).toBe('123')
    expect(somenteDigitos('')).toBe('')
  })
})

describe('digitoVerificadorEan13', () => {
  it('calcula o DV do EAN-13 da Valentina (ref 1212 → 9)', () => {
    expect(digitoVerificadorEan13('700000001212')).toBe(9)
  })
  it('rejeita entradas que não têm exatamente 12 dígitos', () => {
    expect(digitoVerificadorEan13('70000000121')).toBeNull() // 11 dígitos
    expect(digitoVerificadorEan13('70000000121a')).toBeNull() // tem letra
  })
})

describe('ean13Valido', () => {
  it('aceita um EAN-13 com dígito verificador correto', () => {
    expect(ean13Valido('7000000012129')).toBe(true)
  })
  it('rejeita quando o dígito verificador não bate', () => {
    expect(ean13Valido('7000000012125')).toBe(false)
  })
  it('rejeita tamanho errado', () => {
    expect(ean13Valido('700000001212')).toBe(false) // 12 dígitos
  })
})

describe('refFromEan', () => {
  it('extrai a ref sem zeros à esquerda', () => {
    expect(refFromEan('7000000012129')).toBe('1212')
  })
  it('extrai uma ref de um único dígito', () => {
    // 7000000 + 00001 + DV  → ref 1
    const dv = digitoVerificadorEan13('700000000001')
    expect(refFromEan(`700000000001${dv}`)).toBe('1')
  })
  it('retorna null fora do padrão Valentina', () => {
    expect(refFromEan('7891234567895')).toBeNull() // outro prefixo
    expect(refFromEan('70000000121')).toBeNull() // tamanho errado
  })
})

describe('interpretarLeitura', () => {
  it('devolve ref e número cru para um código Valentina', () => {
    expect(interpretarLeitura('7000000012129')).toEqual({
      ref: '1212',
      cru: '7000000012129',
    })
  })
  it('sem ref reconhecível, ainda devolve o número cru', () => {
    expect(interpretarLeitura('7891234567895')).toEqual({
      ref: null,
      cru: '7891234567895',
    })
  })
})
